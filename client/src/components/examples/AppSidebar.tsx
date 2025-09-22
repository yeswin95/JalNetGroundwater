import { AppSidebar } from '../AppSidebar';
import { useState } from 'react';

export default function AppSidebarExample() {
  // TODO: remove mock functionality
  const mockStations = [
    {
      id: "DW-001",
      name: "North Delhi Station",
      location: "Rohini Sector 15",
      status: "critical" as const,
      currentLevel: 15.5,
      trend: "down" as const
    },
    {
      id: "DW-002",
      name: "Central Station", 
      location: "Connaught Place",
      status: "warning" as const,
      currentLevel: 22.3,
      trend: "stable" as const
    },
    {
      id: "DW-003",
      name: "South Station",
      location: "Greater Kailash",
      status: "normal" as const,
      currentLevel: 28.7,
      trend: "up" as const
    }
  ];

  const [selectedStation, setSelectedStation] = useState<typeof mockStations[0] | null>(mockStations[0]);

  return (
    <div className="h-96 w-80">
      <AppSidebar
        stations={mockStations}
        selectedStation={selectedStation}
        onStationSelect={setSelectedStation}
        onFilterChange={(filters) => console.log('Filters changed:', filters)}
        onNavigate={(route) => console.log('Navigate to:', route)}
      />
    </div>
  );
}