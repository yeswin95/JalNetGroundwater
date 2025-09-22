import { useState } from "react";
import { AppSidebar } from "./AppSidebar";
import Header from "./Header";
import StationMap from "./StationMap";
import StationDetail from "./StationDetail";
import Dashboard from "./Dashboard";
import AlertNotification from "./AlertNotification";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// TODO: remove mock functionality
const mockStations = [
  {
    id: "DW-001",
    name: "North Delhi Station",
    latitude: 28.7041,
    longitude: 77.1025,
    currentLevel: 15.5,
    status: "critical" as const,
    lastUpdated: "2 min ago",
    trend: "down" as const,
    maxLevel: 35.0,
    minLevel: 5.0,
    averageLevel: 22.8,
    location: "Rohini Sector 15",
    district: "North Delhi",
    aquiferType: "Alluvial",
    depth: 45.0
  },
  {
    id: "DW-002",
    name: "Central Station",
    latitude: 28.6139,
    longitude: 77.2090,
    currentLevel: 22.3,
    status: "warning" as const,
    lastUpdated: "5 min ago",
    trend: "stable" as const,
    maxLevel: 40.0,
    minLevel: 8.0,
    averageLevel: 25.1,
    location: "Connaught Place",
    district: "Central Delhi",
    aquiferType: "Alluvial",
    depth: 50.0
  },
  {
    id: "DW-003",
    name: "South Station",
    latitude: 28.5355,
    longitude: 77.3910,
    currentLevel: 28.7,
    status: "normal" as const,
    lastUpdated: "1 min ago",
    trend: "up" as const,
    maxLevel: 42.0,
    minLevel: 12.0,
    averageLevel: 28.5,
    location: "Greater Kailash",
    district: "South Delhi",
    aquiferType: "Quaternary",
    depth: 55.0
  },
  // Additional stations for demonstration
  {
    id: "DW-004",
    name: "East Station",
    latitude: 28.6569,
    longitude: 77.2733,
    currentLevel: 19.2,
    status: "warning" as const,
    lastUpdated: "3 min ago",
    trend: "down" as const,
    maxLevel: 38.0,
    minLevel: 6.0,
    averageLevel: 21.8,
    location: "Laxmi Nagar",
    district: "East Delhi",
    aquiferType: "Alluvial",
    depth: 48.0
  },
  {
    id: "DW-005",
    name: "West Station",
    latitude: 28.6358,
    longitude: 77.1058,
    currentLevel: 31.5,
    status: "normal" as const,
    lastUpdated: "4 min ago",
    trend: "up" as const,
    maxLevel: 45.0,
    minLevel: 15.0,
    averageLevel: 32.1,
    location: "Janakpuri",
    district: "West Delhi",
    aquiferType: "Quaternary",
    depth: 60.0
  }
];

const mockAlerts = [
  {
    id: "alert-001",
    type: "critical" as const,
    title: "Critical Water Level Drop",
    message: "Station DW-001 has dropped below critical threshold of 16m",
    stationId: "DW-001",
    stationName: "North Delhi Station",
    timestamp: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
    isRead: false,
    value: 15.5,
    unit: "m"
  },
  {
    id: "alert-002",
    type: "warning" as const,
    title: "Declining Trend Detected",
    message: "Station DW-002 showing consistent decline over 24 hours",
    stationId: "DW-002",
    stationName: "Central Station",
    timestamp: new Date(Date.now() - 15 * 60 * 1000).toISOString(),
    isRead: false,
    value: 22.3,
    unit: "m"
  },
  {
    id: "alert-003",
    type: "info" as const,
    title: "System Backup Complete",
    message: "Daily data backup completed successfully",
    timestamp: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
    isRead: true
  },
  {
    id: "alert-004",
    type: "warning" as const,
    title: "East Station Alert",
    message: "Station DW-004 water level declining faster than normal",
    stationId: "DW-004",
    stationName: "East Station",
    timestamp: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    isRead: false,
    value: 19.2,
    unit: "m"
  }
];

const mockStats = {
  totalStations: 5260,
  normalStations: 4800,
  warningStations: 350,
  criticalStations: 110,
  averageLevel: 23.5,
  trendDirection: "down" as const,
  lastUpdated: "2024-09-22 14:30:00"
};

const mockChartData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  level: 20 + Math.sin(i * 0.2) * 5 + Math.random() * 2,
  precipitation: Math.random() * 10
}));

export default function JalNetApp() {
  const [selectedStation, setSelectedStation] = useState(mockStations[0]);
  const [currentView, setCurrentView] = useState("map");
  const [alerts, setAlerts] = useState(mockAlerts);

  const handleStationSelect = (station: any) => {
    setSelectedStation(station);
    console.log('Selected station:', station.name);
  };

  const handleLogout = () => {
    console.log('Logout clicked');
    // This would trigger logout in the parent App component
    window.location.reload();
  };

  const handleMarkAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ));
    console.log('Marked alert as read:', alertId);
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    console.log('Dismissed alert:', alertId);
  };

  const handleViewStation = (stationId: string) => {
    const station = mockStations.find(s => s.id === stationId);
    if (station) {
      setSelectedStation(station);
      setCurrentView("map");
      console.log('Viewing station from alert:', station.name);
    }
  };

  const handleGenerateReport = (stationId?: string) => {
    if (stationId) {
      console.log('Generating report for station:', stationId);
    } else {
      console.log('Generating general report');
    }
    // TODO: Implement actual report generation
  };

  const handleNavigate = (route: string) => {
    setCurrentView(route);
    console.log('Navigating to:', route);
  };

  const handleFilterChange = (filters: any) => {
    console.log('Filters changed:', filters);
    // TODO: Implement actual filtering
  };

  const unreadAlertCount = alerts.filter(alert => !alert.isRead).length;

  return (
    <>
      <AppSidebar
        stations={mockStations}
        selectedStation={selectedStation}
        onStationSelect={handleStationSelect}
        onFilterChange={handleFilterChange}
        onNavigate={handleNavigate}
      />
      
      <div className="flex flex-col flex-1">
        <Header
          userName="Dr. Sarah Johnson"
          userRole="researcher"
          alertCount={unreadAlertCount}
          onLogout={handleLogout}
        />
        
        <main className="flex-1 overflow-hidden">
          <Tabs value={currentView} onValueChange={setCurrentView} className="h-full">
            <div className="border-b px-4">
              <TabsList className="grid w-fit grid-cols-3">
                <TabsTrigger value="dashboard" data-testid="tab-dashboard">Dashboard</TabsTrigger>
                <TabsTrigger value="map" data-testid="tab-map">Station Map</TabsTrigger>
                <TabsTrigger value="alerts" data-testid="tab-alerts">
                  Alerts {unreadAlertCount > 0 && `(${unreadAlertCount})`}
                </TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="dashboard" className="m-0 h-[calc(100vh-8rem)] overflow-auto">
              <Dashboard
                stats={mockStats}
                chartData={mockChartData}
                onViewStation={handleViewStation}
                onGenerateReport={() => handleGenerateReport()}
              />
            </TabsContent>
            
            <TabsContent value="map" className="m-0 h-[calc(100vh-8rem)]">
              <div className="flex h-full">
                <div className="flex-1">
                  <StationMap
                    stations={mockStations}
                    selectedStation={selectedStation}
                    onStationSelect={handleStationSelect}
                  />
                </div>
                <div className="w-80 border-l">
                  <StationDetail
                    station={selectedStation}
                    onGenerateReport={handleGenerateReport}
                  />
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="alerts" className="m-0 h-[calc(100vh-8rem)] p-4">
              <AlertNotification
                alerts={alerts}
                onMarkAsRead={handleMarkAsRead}
                onDismiss={handleDismissAlert}
                onViewStation={handleViewStation}
                maxHeight="calc(100vh - 12rem)"
              />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </>
  );
}