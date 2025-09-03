// Mock data for Rogue Wi-Fi AP Detection System

export const mockAccessPoints = [
  {
    id: 1,
    ssid: "HomeWiFi_5G",
    bssid: "AA:BB:CC:DD:EE:01",
    vendor: "Linksys",
    signalStrength: -45,
    encryption: "WPA3",
    status: "Safe",
    beaconInterval: 100,
    probeRequests: 15,
    anomalyScore: 0.12,
    firstSeen: "2025-01-15T10:30:00Z",
    lastSeen: "2025-01-15T11:45:00Z"
  },
  {
    id: 2,
    ssid: "Starbucks_WiFi",
    bssid: "BB:CC:DD:EE:FF:02",
    vendor: "Cisco",
    signalStrength: -65,
    encryption: "Open",
    status: "Suspicious",
    beaconInterval: 102,
    probeRequests: 45,
    anomalyScore: 0.67,
    firstSeen: "2025-01-15T09:15:00Z",
    lastSeen: "2025-01-15T11:45:00Z"
  },
  {
    id: 3,
    ssid: "FreeWiFi_Login",
    bssid: "CC:DD:EE:FF:AA:03",
    vendor: "Unknown",
    signalStrength: -55,
    encryption: "Open",
    status: "Rogue",
    beaconInterval: 150,
    probeRequests: 120,
    anomalyScore: 0.89,
    firstSeen: "2025-01-15T11:20:00Z",
    lastSeen: "2025-01-15T11:45:00Z"
  },
  {
    id: 4,
    ssid: "Office_Network",
    bssid: "DD:EE:FF:AA:BB:04",
    vendor: "Netgear",
    signalStrength: -38,
    encryption: "WPA2",
    status: "Safe",
    beaconInterval: 100,
    probeRequests: 8,
    anomalyScore: 0.08,
    firstSeen: "2025-01-15T08:00:00Z",
    lastSeen: "2025-01-15T11:45:00Z"
  },
  {
    id: 5,
    ssid: "NETGEAR_Guest",
    bssid: "EE:FF:AA:BB:CC:05",
    vendor: "Netgear",
    signalStrength: -72,
    encryption: "WPA2",
    status: "Safe",
    beaconInterval: 100,
    probeRequests: 12,
    anomalyScore: 0.15,
    firstSeen: "2025-01-15T10:45:00Z",
    lastSeen: "2025-01-15T11:45:00Z"
  },
  {
    id: 6,
    ssid: "Evil_Twin_Network",
    bssid: "FF:AA:BB:CC:DD:06",
    vendor: "Unknown",
    signalStrength: -48,
    encryption: "WPA2",
    status: "Rogue",
    beaconInterval: 200,
    probeRequests: 98,
    anomalyScore: 0.92,
    firstSeen: "2025-01-15T11:30:00Z",
    lastSeen: "2025-01-15T11:45:00Z"
  }
];

export const mockSignalData = [
  { time: "10:30", strength: -45, ap: "HomeWiFi_5G" },
  { time: "10:35", strength: -47, ap: "HomeWiFi_5G" },
  { time: "10:40", strength: -44, ap: "HomeWiFi_5G" },
  { time: "10:45", strength: -46, ap: "HomeWiFi_5G" },
  { time: "10:50", strength: -43, ap: "HomeWiFi_5G" },
  { time: "10:55", strength: -45, ap: "HomeWiFi_5G" },
  { time: "11:00", strength: -48, ap: "HomeWiFi_5G" },
  { time: "11:05", strength: -46, ap: "HomeWiFi_5G" },
  { time: "11:10", strength: -45, ap: "HomeWiFi_5G" },
  { time: "11:15", strength: -44, ap: "HomeWiFi_5G" },
  { time: "11:20", strength: -55, ap: "FreeWiFi_Login" },
  { time: "11:25", strength: -53, ap: "FreeWiFi_Login" },
  { time: "11:30", strength: -48, ap: "Evil_Twin_Network" },
  { time: "11:35", strength: -49, ap: "Evil_Twin_Network" },
  { time: "11:40", strength: -47, ap: "Evil_Twin_Network" },
  { time: "11:45", strength: -48, ap: "Evil_Twin_Network" }
];

export const mockVendorData = [
  { vendor: "Linksys", count: 3, safe: 3, suspicious: 0, rogue: 0 },
  { vendor: "Cisco", count: 5, safe: 3, suspicious: 2, rogue: 0 },
  { vendor: "Netgear", count: 4, safe: 4, suspicious: 0, rogue: 0 },
  { vendor: "Unknown", count: 8, safe: 2, suspicious: 3, rogue: 3 },
  { vendor: "TP-Link", count: 2, safe: 2, suspicious: 0, rogue: 0 }
];

export const mockReports = [
  {
    id: 1,
    date: "2025-01-15",
    time: "11:45",
    scannedCount: 22,
    safeCount: 14,
    suspiciousCount: 5,
    rogueCount: 3,
    status: "Completed"
  },
  {
    id: 2,
    date: "2025-01-15",
    time: "10:30",
    scannedCount: 18,
    safeCount: 16,
    suspiciousCount: 2,
    rogueCount: 0,
    status: "Completed"
  },
  {
    id: 3,
    date: "2025-01-14",
    time: "16:20",
    scannedCount: 25,
    safeCount: 19,
    suspiciousCount: 4,
    rogueCount: 2,
    status: "Completed"
  }
];

export const mockAnomalyData = [
  { time: "10:30", score: 0.12 },
  { time: "10:35", score: 0.15 },
  { time: "10:40", score: 0.11 },
  { time: "10:45", score: 0.18 },
  { time: "10:50", score: 0.14 },
  { time: "10:55", score: 0.67 },
  { time: "11:00", score: 0.72 },
  { time: "11:05", score: 0.65 },
  { time: "11:10", score: 0.69 },
  { time: "11:15", score: 0.71 },
  { time: "11:20", score: 0.89 },
  { time: "11:25", score: 0.92 },
  { time: "11:30", score: 0.88 },
  { time: "11:35", score: 0.94 },
  { time: "11:40", score: 0.91 },
  { time: "11:45", score: 0.93 }
];

export const getStatusCounts = (aps = mockAccessPoints) => {
  const counts = aps.reduce(
    (acc, ap) => {
      acc[ap.status.toLowerCase()]++;
      acc.total++;
      return acc;
    },
    { safe: 0, suspicious: 0, rogue: 0, total: 0 }
  );
  return counts;
};

export const getStatusColor = (status) => {
  switch (status.toLowerCase()) {
    case 'safe': return '#22C55E';
    case 'suspicious': return '#FACC15';
    case 'rogue': return '#EF4444';
    default: return '#3B82F6';
  }
};

export const getStatusGlow = (status) => {
  switch (status.toLowerCase()) {
    case 'safe': return '#4ADE80';
    case 'suspicious': return '#FDE047';
    case 'rogue': return '#F87171';
    default: return '#60A5FA';
  }
};