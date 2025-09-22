import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Search,
  Filter,
  BarChart3,
  AlertTriangle,
  Settings,
  HelpCircle,
  Droplets,
  Zap,
  TrendingUp,
  TrendingDown,
  Activity
} from "lucide-react";

interface Station {
  id: string;
  name: string;
  location: string;
  status: "normal" | "warning" | "critical";
  currentLevel: number;
  trend: "up" | "down" | "stable";
  distance?: number;
}

interface AppSidebarProps {
  stations: Station[];
  selectedStation?: Station | null;
  onStationSelect: (station: Station) => void;
  onFilterChange?: (filters: any) => void;
  onNavigate?: (route: string) => void;
}

export function AppSidebar({
  stations,
  selectedStation,
  onStationSelect,
  onFilterChange,
  onNavigate
}: AppSidebarProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "normal": return <Zap className="h-3 w-3 text-green-600" />;
      case "warning": return <AlertTriangle className="h-3 w-3 text-yellow-600" />;
      case "critical": return <AlertTriangle className="h-3 w-3 text-red-600" />;
      default: return <Activity className="h-3 w-3 text-gray-600" />;
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-3 w-3 text-green-600" />;
      case "down": return <TrendingDown className="h-3 w-3 text-red-600" />;
      default: return <Activity className="h-3 w-3 text-gray-600" />;
    }
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "critical": return "destructive";
      case "warning": return "secondary";
      default: return "outline";
    }
  };

  const criticalStations = stations.filter(s => s.status === 'critical');
  const warningStations = stations.filter(s => s.status === 'warning');
  const normalStations = stations.filter(s => s.status === 'normal');

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <Droplets className="h-5 w-5 text-primary" />
          <span className="font-semibold">JalNet</span>
          <Badge variant="outline" className="text-xs">v1.0</Badge>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search stations..."
            className="pl-10 h-8"
            data-testid="input-search-stations"
          />
        </div>
      </SidebarHeader>

      <SidebarContent>
        {/* Navigation */}
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => onNavigate?.('dashboard')} data-testid="nav-dashboard">
                  <BarChart3 className="h-4 w-4" />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => onNavigate?.('map')} data-testid="nav-map">
                  <MapPin className="h-4 w-4" />
                  <span>Station Map</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton onClick={() => onNavigate?.('alerts')} data-testid="nav-alerts">
                  <AlertTriangle className="h-4 w-4" />
                  <span>Alerts</span>
                  {(criticalStations.length + warningStations.length) > 0 && (
                    <Badge variant="destructive" className="ml-auto h-5 w-5 text-xs p-0 flex items-center justify-center">
                      {criticalStations.length + warningStations.length}
                    </Badge>
                  )}
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator />

        {/* Filters */}
        <SidebarGroup>
          <SidebarGroupLabel className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filters
          </SidebarGroupLabel>
          <SidebarGroupContent className="space-y-2">
            <Select onValueChange={(value) => onFilterChange?.({ status: value })} data-testid="select-status-filter">
              <SelectTrigger className="h-8">
                <SelectValue placeholder="All Statuses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="normal">Normal</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            
            <Select onValueChange={(value) => onFilterChange?.({ district: value })} data-testid="select-district-filter">
              <SelectTrigger className="h-8">
                <SelectValue placeholder="All Districts" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Districts</SelectItem>
                <SelectItem value="north">North District</SelectItem>
                <SelectItem value="south">South District</SelectItem>
                <SelectItem value="east">East District</SelectItem>
                <SelectItem value="west">West District</SelectItem>
              </SelectContent>
            </Select>
          </SidebarGroupContent>
        </SidebarGroup>

        <Separator />

        {/* Station List */}
        <SidebarGroup className="flex-1">
          <SidebarGroupLabel>
            Stations ({stations.length})
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <ScrollArea className="h-[400px]">
              <div className="space-y-1">
                {/* Critical Stations First */}
                {criticalStations.length > 0 && (
                  <>
                    <div className="text-xs font-medium text-red-600 px-2 py-1">
                      Critical ({criticalStations.length})
                    </div>
                    {criticalStations.map((station) => (
                      <Button
                        key={station.id}
                        variant={selectedStation?.id === station.id ? "default" : "ghost"}
                        className="w-full justify-start h-auto p-2"
                        onClick={() => onStationSelect(station)}
                        data-testid={`station-${station.id}`}
                      >
                        <div className="flex items-start gap-2 w-full">
                          <div className="flex items-center gap-1 mt-0.5">
                            {getStatusIcon(station.status)}
                            {getTrendIcon(station.trend)}
                          </div>
                          <div className="flex-1 text-left">
                            <div className="text-sm font-medium">{station.name}</div>
                            <div className="text-xs text-muted-foreground">{station.location}</div>
                            <div className="text-xs font-mono">{station.currentLevel}m</div>
                          </div>
                          <Badge variant={getStatusBadgeVariant(station.status)} className="text-xs">
                            {station.status.charAt(0).toUpperCase()}
                          </Badge>
                        </div>
                      </Button>
                    ))}
                  </>
                )}

                {/* Warning Stations */}
                {warningStations.length > 0 && (
                  <>
                    <div className="text-xs font-medium text-yellow-600 px-2 py-1">
                      Warning ({warningStations.length})
                    </div>
                    {warningStations.map((station) => (
                      <Button
                        key={station.id}
                        variant={selectedStation?.id === station.id ? "default" : "ghost"}
                        className="w-full justify-start h-auto p-2"
                        onClick={() => onStationSelect(station)}
                        data-testid={`station-${station.id}`}
                      >
                        <div className="flex items-start gap-2 w-full">
                          <div className="flex items-center gap-1 mt-0.5">
                            {getStatusIcon(station.status)}
                            {getTrendIcon(station.trend)}
                          </div>
                          <div className="flex-1 text-left">
                            <div className="text-sm font-medium">{station.name}</div>
                            <div className="text-xs text-muted-foreground">{station.location}</div>
                            <div className="text-xs font-mono">{station.currentLevel}m</div>
                          </div>
                          <Badge variant={getStatusBadgeVariant(station.status)} className="text-xs">
                            {station.status.charAt(0).toUpperCase()}
                          </Badge>
                        </div>
                      </Button>
                    ))}
                  </>
                )}

                {/* Normal Stations */}
                {normalStations.length > 0 && (
                  <>
                    <div className="text-xs font-medium text-green-600 px-2 py-1">
                      Normal ({normalStations.length})
                    </div>
                    {normalStations.slice(0, 10).map((station) => (
                      <Button
                        key={station.id}
                        variant={selectedStation?.id === station.id ? "default" : "ghost"}
                        className="w-full justify-start h-auto p-2"
                        onClick={() => onStationSelect(station)}
                        data-testid={`station-${station.id}`}
                      >
                        <div className="flex items-start gap-2 w-full">
                          <div className="flex items-center gap-1 mt-0.5">
                            {getStatusIcon(station.status)}
                            {getTrendIcon(station.trend)}
                          </div>
                          <div className="flex-1 text-left">
                            <div className="text-sm font-medium">{station.name}</div>
                            <div className="text-xs text-muted-foreground">{station.location}</div>
                            <div className="text-xs font-mono">{station.currentLevel}m</div>
                          </div>
                          <Badge variant={getStatusBadgeVariant(station.status)} className="text-xs">
                            {station.status.charAt(0).toUpperCase()}
                          </Badge>
                        </div>
                      </Button>
                    ))}
                    {normalStations.length > 10 && (
                      <div className="text-xs text-muted-foreground text-center py-2">
                        +{normalStations.length - 10} more stations
                      </div>
                    )}
                  </>
                )}
              </div>
            </ScrollArea>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => onNavigate?.('settings')} data-testid="nav-settings">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={() => onNavigate?.('help')} data-testid="nav-help">
              <HelpCircle className="h-4 w-4" />
              <span>Help & Support</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}