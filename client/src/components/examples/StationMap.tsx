import StationMap from '../StationMap';
import { useState } from 'react';

export default function StationMapExample() {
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
      trend: "down" as const
    },
    {
      id: "DW-002", 
      name: "Central Station",
      latitude: 28.6139,
      longitude: 77.2090,
      currentLevel: 22.3,
      status: "warning" as const,
      lastUpdated: "5 min ago",
      trend: "stable" as const
    },
    {
      id: "DW-003",
      name: "South Station",
      latitude: 28.5355,
      longitude: 77.3910,
      currentLevel: 28.7,
      status: "normal" as const,
      lastUpdated: "1 min ago", 
      trend: "up" as const
    }
  ];

  const [selectedStation, setSelectedStation] = useState<typeof mockStations[0] | null>(mockStations[0]);

  return (
    <div className="h-96">
      <StationMap
        stations={mockStations}
        selectedStation={selectedStation}
        onStationSelect={setSelectedStation}
      />
    </div>
  );
}