import AlertNotification from '../AlertNotification';
import { useState } from 'react';

export default function AlertNotificationExample() {
  // TODO: remove mock functionality
  const [alerts, setAlerts] = useState([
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
    }
  ]);

  const handleMarkAsRead = (alertId: string) => {
    setAlerts(prev => prev.map(alert => 
      alert.id === alertId ? { ...alert, isRead: true } : alert
    ));
  };

  const handleDismiss = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  return (
    <div className="h-96 w-96">
      <AlertNotification
        alerts={alerts}
        onMarkAsRead={handleMarkAsRead}
        onDismiss={handleDismiss}
        onViewStation={(id) => console.log('View station:', id)}
      />
    </div>
  );
}