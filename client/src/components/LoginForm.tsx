import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Droplets, User, Lock, LogIn } from "lucide-react";

interface LoginFormProps {
  onLogin: (credentials: { username: string; password: string; role: string }) => void;
  isLoading?: boolean;
}

export default function LoginForm({ onLogin, isLoading = false }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password && role) {
      onLogin({ username, password, role });
      console.log(`Login attempt: ${username} as ${role}`);
    }
  };

  const isValid = username.length > 0 && password.length > 0 && role.length > 0;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2">
            <Droplets className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">JalNet</h1>
          </div>
          <div className="space-y-2">
            <CardTitle>Groundwater Monitoring System</CardTitle>
            <p className="text-sm text-muted-foreground">
              Sign in to access real-time DWLR data and AI-powered insights
            </p>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="pl-10"
                  data-testid="input-username"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  data-testid="input-password"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">User Role</Label>
              <Select value={role} onValueChange={setRole} data-testid="select-role" required>
                <SelectTrigger>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="researcher">
                    <div className="flex items-center gap-2">
                      <Badge variant="default" className="text-xs">Researcher</Badge>
                      <span className="text-sm">Full access to data analysis</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="policymaker">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">Policymaker</Badge>
                      <span className="text-sm">Policy insights and reports</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="public">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">Public</Badge>
                      <span className="text-sm">Basic monitoring access</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              disabled={!isValid || isLoading}
              data-testid="button-login"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin"></div>
                  Signing in...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  Sign In
                </div>
              )}
            </Button>
          </form>

          <Separator />
          
          <div className="space-y-3">
            <div className="text-center text-sm text-muted-foreground">
              Demo Credentials
            </div>
            <div className="grid gap-2 text-xs">
              <div className="flex justify-between items-center p-2 rounded border">
                <span>Researcher:</span>
                <code className="bg-muted px-2 py-1 rounded">researcher / demo123</code>
              </div>
              <div className="flex justify-between items-center p-2 rounded border">
                <span>Policymaker:</span>
                <code className="bg-muted px-2 py-1 rounded">policy / demo123</code>
              </div>
              <div className="flex justify-between items-center p-2 rounded border">
                <span>Public:</span>
                <code className="bg-muted px-2 py-1 rounded">public / demo123</code>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-muted-foreground">
            <p>© 2024 JalNet - Groundwater Monitoring System</p>
            <p>Powered by AI and real-time DWLR data</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}