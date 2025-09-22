import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider } from "@/components/ui/sidebar";
import NotFound from "@/pages/not-found";
import JalNetApp from "@/components/JalNetApp";
import LoginForm from "@/components/LoginForm";
import { useState } from "react";

function Router() {
  return (
    <Switch>
      <Route path="/" component={JalNetApp} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<{
    username: string;
    role: "researcher" | "policymaker" | "public";
  } | null>(null);

  const handleLogin = (credentials: { username: string; password: string; role: string }) => {
    // TODO: Replace with actual authentication
    console.log('Login successful:', credentials);
    setCurrentUser({
      username: credentials.username,
      role: credentials.role as "researcher" | "policymaker" | "public"
    });
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    console.log('User logged out');
  };

  if (!isAuthenticated || !currentUser) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <LoginForm onLogin={handleLogin} />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  // Custom sidebar width for JalNet
  const style = {
    "--sidebar-width": "20rem",       // 320px for better content
    "--sidebar-width-icon": "4rem",   // default icon width
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SidebarProvider style={style as React.CSSProperties}>
          <div className="flex h-screen w-full">
            <Router />
          </div>
        </SidebarProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
