import Dashboard from '../Dashboard';

export default function DashboardExample() {
  // TODO: remove mock functionality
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

  return (
    <Dashboard
      stats={mockStats}
      chartData={mockChartData}
      onViewStation={(id) => console.log('View station:', id)}
      onGenerateReport={() => console.log('Generate report clicked')}
    />
  );
}