import StationDetail from '../StationDetail';

export default function StationDetailExample() {
  // TODO: remove mock functionality
  const mockStation = {
    id: "DW-001",
    name: "North Delhi Monitoring Station",
    latitude: 28.7041,
    longitude: 77.1025,
    currentLevel: 15.5,
    status: "critical" as const,
    lastUpdated: "2 minutes ago",
    trend: "down" as const,
    maxLevel: 35.0,
    minLevel: 5.0,
    averageLevel: 22.8,
    location: "Rohini Sector 15",
    district: "North Delhi",
    aquiferType: "Alluvial",
    depth: 45.0
  };

  return (
    <div className="h-96">
      <StationDetail
        station={mockStation}
        onClose={() => console.log('Close clicked')}
        onGenerateReport={(id) => console.log('Generate report for:', id)}
      />
    </div>
  );
}