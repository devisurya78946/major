# Rogue Wi-Fi AP Detection System - API Contracts & Integration Plan

## 📋 API Contracts

### 1. Access Points API

#### GET /api/access-points
**Description:** Retrieve all detected access points
```json
{
  "accessPoints": [
    {
      "id": "string",
      "ssid": "string",
      "bssid": "string",
      "vendor": "string", 
      "signalStrength": "number",
      "encryption": "string",
      "status": "Safe|Suspicious|Rogue",
      "beaconInterval": "number",
      "probeRequests": "number",
      "anomalyScore": "number", // 0-1
      "firstSeen": "ISO timestamp",
      "lastSeen": "ISO timestamp",
      "location": "string (optional)"
    }
  ],
  "summary": {
    "total": "number",
    "safe": "number", 
    "suspicious": "number",
    "rogue": "number"
  }
}
```

#### GET /api/access-points/:id
**Description:** Get detailed analysis for specific access point
```json
{
  "id": "string",
  "ssid": "string",
  "bssid": "string", 
  "vendor": "string",
  "signalStrength": "number",
  "encryption": "string",
  "status": "Safe|Suspicious|Rogue",
  "beaconInterval": "number",
  "probeRequests": "number",
  "anomalyScore": "number",
  "firstSeen": "ISO timestamp",
  "lastSeen": "ISO timestamp",
  "analysis": {
    "mlModel": "KNN + Isolation Forest",
    "confidence": "number",
    "riskFactors": ["string"],
    "recommendations": ["string"]
  },
  "anomalyHistory": [
    {
      "timestamp": "ISO timestamp",
      "score": "number"
    }
  ]
}
```

### 2. Scanning API

#### POST /api/scan/start
**Description:** Start new Wi-Fi scan
```json
{
  "scanId": "string",
  "startTime": "ISO timestamp",
  "status": "started"
}
```

#### GET /api/scan/status/:scanId
**Description:** Get scan progress
```json
{
  "scanId": "string",
  "status": "scanning|completed|failed",
  "progress": "number", // 0-100
  "discoveredCount": "number",
  "estimatedCompletion": "ISO timestamp"
}
```

### 3. Reports API

#### GET /api/reports
**Description:** Get historical scan reports
```json
{
  "reports": [
    {
      "id": "string", 
      "date": "YYYY-MM-DD",
      "time": "HH:MM",
      "scannedCount": "number",
      "safeCount": "number",
      "suspiciousCount": "number", 
      "rogueCount": "number",
      "status": "completed|failed",
      "duration": "number" // seconds
    }
  ]
}
```

#### POST /api/reports/:id/export
**Description:** Export report as PDF/JSON
```json
{
  "downloadUrl": "string",
  "format": "pdf|json",
  "expiresAt": "ISO timestamp"
}
```

### 4. Settings API

#### GET /api/settings
**Description:** Get current system settings
```json
{
  "scanFrequency": "number", // seconds
  "autoScan": "boolean",
  "alertsEnabled": "boolean",
  "isDarkMode": "boolean",
  "whitelist": [
    {
      "id": "string",
      "ssid": "string", 
      "bssid": "string",
      "addedAt": "ISO timestamp"
    }
  ]
}
```

#### PUT /api/settings
**Description:** Update system settings
**Request Body:** Same as GET response

### 5. Alerts API

#### GET /api/alerts
**Description:** Get recent security alerts
```json
{
  "alerts": [
    {
      "id": "string",
      "type": "rogue|suspicious",
      "ssid": "string",
      "bssid": "string", 
      "signalStrength": "number",
      "anomalyScore": "number",
      "timestamp": "ISO timestamp",
      "dismissed": "boolean"
    }
  ]
}
```

#### POST /api/alerts/:id/dismiss
**Description:** Dismiss specific alert

## 🔄 Mock Data Replacement Plan

### Current Mock Data (mock.js)
- `mockAccessPoints` → Replace with `/api/access-points`
- `mockSignalData` → Replace with `/api/access-points/:id` (anomalyHistory)
- `mockVendorData` → Replace with computed from `/api/access-points` 
- `mockReports` → Replace with `/api/reports`
- `mockAnomalyData` → Replace with `/api/access-points/:id` (anomalyHistory)

### Frontend Integration Changes Required

#### 1. Dashboard Component (`/src/pages/Dashboard.jsx`)
```javascript
// Replace mock data calls with API calls
useEffect(() => {
  const fetchAccessPoints = async () => {
    const response = await fetch(`${API}/access-points`);
    const data = await response.json();
    setAccessPoints(data.accessPoints);
    setStats(data.summary);
  };
  fetchAccessPoints();
}, []);
```

#### 2. Analysis Component (`/src/pages/Analysis.jsx`)
```javascript
// Fetch detailed AP analysis
useEffect(() => {
  const fetchAPDetails = async (apId) => {
    const response = await fetch(`${API}/access-points/${apId}`);
    const data = await response.json();
    setSelectedAP(data);
    setAnomalyData(data.anomalyHistory);
  };
  if (apId) fetchAPDetails(apId);
}, [apId]);
```

#### 3. Reports Component (`/src/pages/Reports.jsx`)
```javascript
// Replace with API call
useEffect(() => {
  const fetchReports = async () => {
    const response = await fetch(`${API}/reports`);
    const data = await response.json();
    setReports(data.reports);
  };
  fetchReports();
}, []);
```

#### 4. Settings Component (`/src/pages/Settings.jsx`)
```javascript
// Load and save settings via API
useEffect(() => {
  const fetchSettings = async () => {
    const response = await fetch(`${API}/settings`);
    const data = await response.json();
    setSettings(data);
  };
  fetchSettings();
}, []);

const handleSaveSettings = async () => {
  await fetch(`${API}/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings)
  });
};
```

## 🛠 Backend Implementation Plan

### 1. Database Schema (MongoDB)
```javascript
// Access Point Collection
{
  _id: ObjectId,
  ssid: String,
  bssid: String,
  vendor: String,
  signalStrength: Number,
  encryption: String,
  status: String, // Safe, Suspicious, Rogue
  beaconInterval: Number,
  probeRequests: Number,
  anomalyScore: Number,
  firstSeen: Date,
  lastSeen: Date,
  location: String,
  anomalyHistory: [{
    timestamp: Date,
    score: Number
  }]
}

// Scan Reports Collection
{
  _id: ObjectId,
  scanId: String,
  startTime: Date,
  endTime: Date,
  scannedCount: Number,
  safeCount: Number,
  suspiciousCount: Number,
  rogueCount: Number,
  status: String,
  accessPoints: [ObjectId] // References
}

// Settings Collection
{
  _id: ObjectId,
  scanFrequency: Number,
  autoScan: Boolean,
  alertsEnabled: Boolean,
  isDarkMode: Boolean,
  whitelist: [{
    ssid: String,
    bssid: String,
    addedAt: Date
  }]
}
```

### 2. Business Logic Implementation
- **ML Detection:** Implement KNN + Isolation Forest anomaly detection
- **Real-time Scanning:** Background service for Wi-Fi scanning
- **Alert System:** WebSocket notifications for rogue AP detection
- **Data Processing:** Signal strength analysis and vendor identification

### 3. Security Considerations
- **Rate Limiting:** Prevent API abuse
- **Input Validation:** Sanitize all user inputs
- **Authentication:** JWT-based auth for production deployment
- **CORS:** Configure appropriate CORS policies

## 🔌 Frontend-Backend Integration Steps

1. **Remove Mock Data:** Delete mock.js imports from all components
2. **Add API Service:** Create `/services/api.js` with centralized API calls
3. **Update State Management:** Replace mock data with API responses
4. **Error Handling:** Add proper error boundaries and loading states
5. **Real-time Updates:** Implement WebSocket connection for live data
6. **Testing:** Ensure all API endpoints work with frontend components

## 📊 Performance Optimizations

- **Caching:** Implement Redis for frequently accessed data
- **Pagination:** Add pagination for large datasets
- **WebSocket:** Real-time updates without polling
- **Compression:** Enable gzip compression for API responses
- **Database Indexing:** Optimize MongoDB queries with proper indexes

## 🚀 Deployment Considerations

- **Environment Variables:** Configure different settings for dev/prod
- **Database Connection:** Ensure MongoDB connection pooling
- **API Documentation:** Generate Swagger/OpenAPI documentation
- **Monitoring:** Add logging and performance monitoring
- **Backup Strategy:** Regular database backups

This document serves as the complete protocol for seamless backend integration and maintaining the neon-styled, futuristic UI experience.