import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  Droplets, 
  AlertTriangle, 
  Activity,
  BarChart3,
  Zap,
  Eye,
  Download
} from "lucide-react";

interface DashboardStats {
  totalStations: number;
  normalStations: number;
  warningStations: number;
  criticalStations: number;
  averageLevel: number;
  trendDirection: "up" | "down" | "stable";
  lastUpdated: string;
}

interface ChartData {
  date: string;
  level: number;
  precipitation: number;
}

interface DashboardProps {
  stats: DashboardStats;
  chartData: ChartData[];
  onViewStation?: (stationId: string) => void;
  onGenerateReport?: () => void;
}

export default function Dashboard({
  stats,
  chartData,
  onViewStation,
  onGenerateReport
}: DashboardProps) {
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="h-4 w-4 text-green-600" />;
      case "down": return <TrendingDown className="h-4 w-4 text-red-600" />;
      default: return <Activity className="h-4 w-4 text-gray-600" />;
    }
  };

  const criticalPercentage = (stats.criticalStations / stats.totalStations) * 100;
  const warningPercentage = (stats.warningStations / stats.totalStations) * 100;
  const normalPercentage = (stats.normalStations / stats.totalStations) * 100;

  // TODO: Replace with actual chart library (Recharts/Chart.js)
  const mockChartPoints = chartData.map((_, index) => {
    const x = (index / (chartData.length - 1)) * 100;
    const y = 20 + Math.sin(index * 0.5) * 15 + Math.random() * 10;
    return `${x},${y}`;
  }).join(' ');

  return (
    <div className="space-y-6 p-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Stations</CardTitle>
            <Droplets className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalStations}</div>
            <p className="text-xs text-muted-foreground">
              DWLR monitoring stations
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Level</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold">{stats.averageLevel}m</div>
              {getTrendIcon(stats.trendDirection)}
            </div>
            <p className="text-xs text-muted-foreground">
              Last 24 hours trend
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{stats.criticalStations}</div>
            <p className="text-xs text-muted-foreground">
              Require immediate attention
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Status</CardTitle>
            <Zap className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Online</div>
            <p className="text-xs text-muted-foreground">
              All systems operational
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Station Status Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                Normal
              </span>
              <span>{stats.normalStations} stations</span>
            </div>
            <Progress value={normalPercentage} className="h-2" />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="flex items-center gap-2">
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                Warning
              </span>
              <span>{stats.warningStations} stations</span>
            </div>
            <Progress value={warningPercentage} className="h-2 bg-yellow-100" />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                Critical
              </span>
              <span>{stats.criticalStations} stations</span>
            </div>
            <Progress value={criticalPercentage} className="h-2 bg-red-100" />
          </div>
        </CardContent>
      </Card>

      {/* Charts and Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Water Level Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList>
              <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
              <TabsTrigger value="precipitation" data-testid="tab-precipitation">Precipitation</TabsTrigger>
              <TabsTrigger value="forecasting" data-testid="tab-forecasting">AI Forecasting</TabsTrigger>
            </TabsList>
            
            <TabsContent value="overview" className="space-y-4">
              <div className="h-64 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-lg border relative overflow-hidden">
                {/* Mock chart - TODO: Replace with Recharts */}
                <svg className="absolute inset-0 w-full h-full">
                  <polyline
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="2"
                    points={mockChartPoints}
                    className="opacity-80"
                  />
                  <defs>
                    <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3"/>
                      <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  <polygon
                    fill="url(#chartGradient)"
                    points={`0,100 ${mockChartPoints} 100,100`}
                  />
                </svg>
                
                <div className="absolute top-4 left-4">
                  <div className="text-sm font-medium">Average Water Level (m)</div>
                  <div className="text-xs text-muted-foreground">Last 30 days</div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="precipitation" className="space-y-4">
              <div className="h-64 bg-gradient-to-br from-sky-50 to-blue-50 dark:from-sky-950 dark:to-blue-950 rounded-lg border flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <BarChart3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Precipitation correlation analysis</p>
                  <p className="text-xs">AI-powered insights coming soon</p>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="forecasting" className="space-y-4">
              <div className="h-64 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 rounded-lg border flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Machine Learning Forecasts</p>
                  <p className="text-xs">Prophet & LSTM models in development</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Critical Stations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {/* TODO: Replace with actual critical station data */}
              {[1, 2, 3].map((index) => (
                <div key={index} className="flex items-center justify-between p-2 rounded border">
                  <div className="text-sm">
                    <div className="font-medium">Station DW-{index}01</div>
                    <div className="text-muted-foreground text-xs">Level: {(15 - index * 2).toFixed(1)}m</div>
                  </div>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => onViewStation?.(`DW-${index}01`)}
                    data-testid={`button-view-critical-${index}`}
                  >
                    <Eye className="h-3 w-3 mr-1" />
                    View
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Alerts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {[
                { type: "critical", message: "Station DW-001 below critical threshold", time: "2 min ago" },
                { type: "warning", message: "Station DW-045 showing declining trend", time: "15 min ago" },
                { type: "info", message: "Daily backup completed successfully", time: "1 hour ago" }
              ].map((alert, index) => (
                <div key={index} className="flex items-start gap-2 p-2 rounded border">
                  <div className="mt-0.5">
                    <AlertTriangle className={`h-3 w-3 ${
                      alert.type === 'critical' ? 'text-red-500' : 
                      alert.type === 'warning' ? 'text-yellow-500' : 'text-blue-500'
                    }`} />
                  </div>
                  <div className="text-xs flex-1">
                    <p className="text-sm">{alert.message}</p>
                    <p className="text-muted-foreground">{alert.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Quick Reports</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button 
              variant="outline" 
              className="w-full justify-start text-sm"
              onClick={onGenerateReport}
              data-testid="button-daily-report"
            >
              <Download className="mr-2 h-3 w-3" />
              Daily Summary Report
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start text-sm"
              onClick={() => console.log('Weekly analysis generated')}
              data-testid="button-weekly-analysis"
            >
              <BarChart3 className="mr-2 h-3 w-3" />
              Weekly Analysis
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start text-sm"
              onClick={() => console.log('Custom report builder opened')}
              data-testid="button-custom-report"
            >
              <Activity className="mr-2 h-3 w-3" />
              Custom Report
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Last Updated */}
      <div className="text-center text-sm text-muted-foreground">
        Last updated: {stats.lastUpdated}
      </div>
    </div>
  );
}