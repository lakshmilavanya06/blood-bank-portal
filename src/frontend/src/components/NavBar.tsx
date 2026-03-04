import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Droplets, LayoutDashboard, LogOut, User } from "lucide-react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

export function NavBar() {
  const { clear } = useInternetIdentity();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-card/90 backdrop-blur-sm shadow-xs">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link to="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-crimson flex items-center justify-center shadow-blood/30">
            <Droplets className="w-4.5 h-4.5 text-white" />
          </div>
          <span className="font-display font-bold text-xl text-foreground tracking-tight">
            LifeFlow
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          <Link
            to="/dashboard"
            data-ocid="nav.dashboard_link"
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive("/dashboard")
                ? "bg-crimson/10 text-crimson"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <Link
            to="/profile"
            data-ocid="nav.profile_link"
            className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              isActive("/profile")
                ? "bg-crimson/10 text-crimson"
                : "text-muted-foreground hover:text-foreground hover:bg-muted"
            }`}
          >
            <User className="w-4 h-4" />
            <span className="hidden sm:inline">My Profile</span>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={clear}
            data-ocid="nav.logout_button"
            className="flex items-center gap-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 ml-2"
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </nav>
      </div>
    </header>
  );
}
