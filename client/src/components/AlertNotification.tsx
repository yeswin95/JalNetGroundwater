import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { 
  AlertTriangle, 
  Zap, 
  Info, 
  X, 
  Clock,
  MapPin,
  Droplets,
  TrendingDown,
  TrendingUp
} from "lucide-react";

interface Alert {
  id: string;
  type: "critical" | "warning" | "info";
  title: string;
  message: string;
  stationId?: string;
  stationName?: string;
  timestamp: string;
  isRead: boolean;
  value?: number;
  unit?: string;
}

interface AlertNotificationProps {
  alerts: Alert[];
  onMarkAsRead?: (alertId: string) => void;
  onDismiss?: (alertId: string) => void;
  onViewStation?: (stationId: string) => void;
  maxHeight?: string;
}

export default function AlertNotification({
  alerts,
  onMarkAsRead,
  onDismiss,
  onViewStation,
  maxHeight = "400px"
}: AlertNotificationProps) {
  const getAlertIcon = (type: string) => {
    switch (type) {
      case "critical": return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case "warning": return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case "info": return <Info className="h-4 w-4 text-blue-500" />;
      default: return <Zap className="h-4 w-4 text-gray-500" />;
    }
  };

  const getAlertBadgeVariant = (type: string) => {
    switch (type) {
      case "critical": return "destructive";
      case "warning": return "secondary";
      case "info": return "outline";
      default: return "outline";
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffMs = now.getTime() - alertTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  const unreadAlerts = alerts.filter(alert => !alert.isRead);
  const readAlerts = alerts.filter(alert => alert.isRead);

  if (alerts.length === 0) {
    return (
      <Card className="h-full flex items-center justify-center">
        <CardContent className="text-center text-muted-foreground">
          <Zap className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No alerts at this time</p>
          <p className="text-xs">System monitoring is active</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full">
      <div className="p-4 border-b">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Alerts & Notifications
          </h3>
          <Badge variant="outline" className="text-xs">
            {alerts.length} total
          </Badge>
        </div>
        {unreadAlerts.length > 0 && (
          <p className="text-sm text-muted-foreground mt-1">
            {unreadAlerts.length} unread alert{unreadAlerts.length > 1 ? 's' : ''}
          </p>
        )}
      </div>

      <ScrollArea style={{ height: maxHeight }}>
        <div className="p-4 space-y-4">
          {/* Unread Alerts */}
          {unreadAlerts.length > 0 && (
            <>
              <div className="text-sm font-medium text-muted-foreground">
                Unread ({unreadAlerts.length})
              </div>
              <div className="space-y-3">
                {unreadAlerts.map((alert) => (
                  <Card 
                    key={alert.id} 
                    className={`border-l-4 ${
                      alert.type === 'critical' ? 'border-l-red-500' : 
                      alert.type === 'warning' ? 'border-l-yellow-500' : 'border-l-blue-500'
                    } bg-muted/30`}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-start gap-3">
                        <div className="mt-1">
                          {getAlertIcon(alert.type)}
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-medium">{alert.title}</h4>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-5 w-5 p-0 text-muted-foreground hover:text-foreground"
                              onClick={() => onDismiss?.(alert.id)}
                              data-testid={`button-dismiss-${alert.id}`}
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          <p className="text-sm text-muted-foreground">{alert.message}</p>
                          
                          {alert.stationName && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <MapPin className="h-3 w-3" />
                              {alert.stationName}
                              {alert.value && alert.unit && (
                                <span className="ml-2 font-mono">
                                  {alert.value}{alert.unit}
                                </span>
                              )}
                            </div>
                          )}
                          
                          <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-2">
                              <Badge variant={getAlertBadgeVariant(alert.type)} className="text-xs">
                                {alert.type.toUpperCase()}
                              </Badge>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <Clock className="h-3 w-3" />
                                {getTimeAgo(alert.timestamp)}
                              </div>
                            </div>
                            
                            <div className="flex gap-1">
                              {alert.stationId && (
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="h-6 text-xs"
                                  onClick={() => onViewStation?.(alert.stationId!)}
                                  data-testid={`button-view-station-${alert.id}`}
                                >
                                  View Station
                                </Button>
                              )}
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-6 text-xs"
                                onClick={() => onMarkAsRead?.(alert.id)}
                                data-testid={`button-mark-read-${alert.id}`}
                              >
                                Mark Read
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}

          {/* Read Alerts */}
          {readAlerts.length > 0 && (
            <>
              {unreadAlerts.length > 0 && <Separator />}
              <div className="text-sm font-medium text-muted-foreground">
                Recent ({readAlerts.slice(0, 10).length})
              </div>
              <div className="space-y-2">
                {readAlerts.slice(0, 10).map((alert) => (
                  <Card key={alert.id} className="opacity-75">
                    <CardContent className="p-2">
                      <div className="flex items-start gap-2">
                        <div className="mt-0.5 opacity-60">
                          {getAlertIcon(alert.type)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-xs font-medium">{alert.title}</p>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="h-4 w-4 p-0 text-muted-foreground"
                              onClick={() => onDismiss?.(alert.id)}
                              data-testid={`button-dismiss-${alert.id}`}
                            >
                              <X className="h-2 w-2" />
                            </Button>
                          </div>
                          <p className="text-xs text-muted-foreground">{alert.message}</p>
                          <div className="flex items-center justify-between mt-1">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-2 w-2" />
                              {getTimeAgo(alert.timestamp)}
                            </div>
                            {alert.stationId && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-5 text-xs"
                                onClick={() => onViewStation?.(alert.stationId!)}
                                data-testid={`button-view-station-${alert.id}`}
                              >
                                View
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </ScrollArea>
    </Card>
  );
}