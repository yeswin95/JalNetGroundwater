import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { 
  MapPin, 
  Droplets, 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Download,
  AlertTriangle,
  Zap,
  Activity
} from "lucide-react";

interface Station {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  currentLevel: number;
  status: "normal" | "warning" | "critical";
  lastUpdated: string;
  trend: "up" | "down" | "stable";
  maxLevel: number;
  minLevel: number;
  averageLevel: number;
  location: string;
  district: string;
  aquiferType: string;
  depth: number;
}

interface StationDetailProps {
  station: Station | null;
  onClose?: () => void;
  onGenerateReport?: (stationId: string) => void;
}

export default function StationDetail({ 
  station, 
  onClose,
  onGenerateReport 
}: StationDetailProps) {
  if (!station) {
    return (
      <Card className="h-full flex items-center justify-center">
        <CardContent className="text-center text-muted-foreground">
          <MapPin className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>Select a station from the map to view details</p>
        </CardContent>
      </Card>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "text-green-600";
      case "warning": return "text-yellow-600";  
      case "critical": return "text-red-600";
      default: return "text-gray-600";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal": return <Zap className="h-4 w-4 text-green-600" />;
      case "warning": return <AlertTriangle className="h-4 w-4 text-yellow-600" />;
      case "critical": return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "down": return <TrendingDown className="h-4 w-4 text-red-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const levelPercentage = ((station.currentLevel - station.minLevel) / (station.maxLevel - station.minLevel)) * 100;

  return (
    <div className="h-full flex flex-col gap-4 p-4">
      {/* Header */}
      <Card>
        <CardHeader className="pb-4">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                {station.name}
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {station.location}, {station.district}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge 
                variant={station.status === 'critical' ? 'destructive' : station.status === 'warning' ? 'secondary' : 'default'}
                className="flex items-center gap-1"
              >
                {getStatusIcon(station.status)}
                {station.status.toUpperCase()}
              </Badge>
              {onClose && (
                <Button variant="ghost" size="sm" onClick={onClose} data-testid="button-close-detail">
                  ✕
                </Button>
              )}
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Current Water Level */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base flex items-center gap-2">
            <Droplets className="h-4 w-4 text-blue-600" />
            Current Water Level
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold">{station.currentLevel}m</span>
            <div className="flex items-center gap-1">
              {getTrendIcon(station.trend)}
              <span className={`text-sm ${getStatusColor(station.status)}`}>
                {station.trend === 'up' ? '+' : station.trend === 'down' ? '-' : ''}
                {station.trend !== 'stable' ? '0.5m' : 'Stable'}
              </span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Min: {station.minLevel}m</span>
              <span>Max: {station.maxLevel}m</span>
            </div>
            <Progress value={levelPercentage} className="h-2" />
            <p className="text-xs text-muted-foreground">
              {levelPercentage.toFixed(1)}% of capacity range
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Station Information */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Station Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium">Station ID:</span>
              <p className="text-muted-foreground">{station.id}</p>
            </div>
            <div>
              <span className="font-medium">Aquifer Type:</span>
              <p className="text-muted-foreground">{station.aquiferType}</p>
            </div>
            <div>
              <span className="font-medium">Total Depth:</span>
              <p className="text-muted-foreground">{station.depth}m</p>
            </div>
            <div>
              <span className="font-medium">Average Level:</span>
              <p className="text-muted-foreground">{station.averageLevel}m</p>
            </div>
          </div>
          
          <Separator />
          
          <div className="text-sm">
            <span className="font-medium">Coordinates:</span>
            <p className="text-muted-foreground font-mono">
              {station.latitude.toFixed(6)}, {station.longitude.toFixed(6)}
            </p>
          </div>
          
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>Last updated: {station.lastUpdated}</span>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <Button 
            variant="outline" 
            className="w-full justify-start" 
            onClick={() => console.log(`Viewing history for ${station.id}`)}
            data-testid="button-view-history"
          >
            <Activity className="mr-2 h-4 w-4" />
            View Historical Data
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => onGenerateReport?.(station.id)}
            data-testid="button-generate-report"
          >
            <Download className="mr-2 h-4 w-4" />
            Generate Report
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => console.log(`Setting alert for ${station.id}`)}
            data-testid="button-set-alert"
          >
            <AlertTriangle className="mr-2 h-4 w-4" />
            Set Alert Threshold
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}