import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import FloatingChat from "@/components/FloatingChat";

import Home from "@/pages/home";
import Intro from "@/pages/intro";
import ConnectCRA from "@/pages/connect-cra";
import ConnectQB from "@/pages/connect-qb";
import Report from "@/pages/report";
import AdminLogin from "@/pages/admin-login";
import AdminDashboard from "@/pages/admin-dashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/intro" component={Intro} />
      <Route path="/connect-cra" component={ConnectCRA} />
      <Route path="/connect-qb" component={ConnectQB} />
      <Route path="/report" component={Report} />
      <Route path="/admin" component={AdminLogin} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
        <FloatingChat />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
