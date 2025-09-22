import { MapPin, Zap, AlertTriangle, TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Station {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  currentLevel: number;
  status: "normal" | "warning" | "critical";
  lastUpdated: string;
  trend: "up" | "down" | "stable";
}

interface StationMapProps {
  stations: Station[];
  selectedStation?: Station | null;
  onStationSelect: (station: Station) => void;
}

export default function StationMap({
  stations,
  selectedStation,
  onStationSelect
}: StationMapProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "bg-green-500";
      case "warning": return "bg-yellow-500";
      case "critical": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-3 w-3 text-green-600" />;
      case "down": return <TrendingDown className="h-3 w-3 text-red-600" />;
      default: return <div className="h-3 w-3 bg-gray-400 rounded-full" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal": return <Zap className="h-4 w-4 text-green-600" />;
      case "warning": return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case "critical": return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return <MapPin className="h-4 w-4 text-gray-600" />;
    }
  };

  // TODO: Replace with actual map integration (Leaflet/Mapbox)
  return (
    <Card className="h-full relative overflow-hidden">
      {/* Mock map background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950">
        <div className="absolute inset-0 opacity-20">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.3"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <Button size="sm" variant="outline" className="bg-background/80 backdrop-blur" data-testid="button-zoom-in">
          +
        </Button>
        <Button size="sm" variant="outline" className="bg-background/80 backdrop-blur" data-testid="button-zoom-out">
          -
        </Button>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-10">
        <Card className="p-3 bg-background/90 backdrop-blur">
          <h4 className="text-sm font-medium mb-2">Station Status</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span>Normal ({stations.filter(s => s.status === 'normal').length})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span>Warning ({stations.filter(s => s.status === 'warning').length})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Critical ({stations.filter(s => s.status === 'critical').length})</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Station Markers - Simulated positions */}
      <div className="absolute inset-0 z-5">
        {stations.map((station, index) => {
          const x = 10 + (index % 8) * 11; // Distribute across width
          const y = 15 + Math.floor(index / 8) * 15; // Distribute across height
          
          return (
            <div
              key={station.id}
              className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110 ${
                selectedStation?.id === station.id ? 'scale-125 z-20' : 'z-10'
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
              onClick={() => onStationSelect(station)}
              data-testid={`station-marker-${station.id}`}
            >
              <div className={`w-4 h-4 rounded-full border-2 border-white shadow-lg ${getStatusColor(station.status)}`}>
                <div className="absolute -top-2 -right-2">
                  {getTrendIcon(station.trend)}
                </div>
              </div>
              
              {/* Station tooltip on hover */}
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
                <Card className="p-2 bg-background/95 backdrop-blur border shadow-lg min-w-[180px]">
                  <div className="text-xs space-y-1">
                    <div className="flex items-center gap-1 font-medium">
                      {getStatusIcon(station.status)}
                      {station.name}
                    </div>
                    <div className="text-muted-foreground">
                      Level: {station.currentLevel}m
                    </div>
                    <div className="text-muted-foreground">
                      Updated: {station.lastUpdated}
                    </div>
                    <Badge variant={station.status === 'critical' ? 'destructive' : station.status === 'warning' ? 'secondary' : 'default'} className="text-xs">
                      {station.status.toUpperCase()}
                    </Badge>
                  </div>
                </Card>
              </div>
            </div>
          );
        })}
      </div>

      {/* Map info overlay */}
      <div className="absolute top-4 left-4 z-10">
        <Card className="p-3 bg-background/90 backdrop-blur">
          <div className="text-sm">
            <div className="font-medium">Total Stations: {stations.length}</div>
            <div className="text-muted-foreground text-xs">
              Last updated: {new Date().toLocaleTimeString()}
            </div>
          </div>
        </Card>
      </div>
    </Card>
  );
}