import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/hooks/useAuthStore';
import { LogOut, Shield, Trophy, UserCog } from 'lucide-react';
export function AppHeader() {
  const user = useAuthStore(s => s.user);
  const logout = useAuthStore(s => s.logout);
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <header className="bg-secondary/30 border-b border-cyber-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="text-2xl font-bold text-cyber-green font-mono tracking-widest">
              NEXUS
            </Link>
            <nav className="hidden md:flex items-baseline ml-10 space-x-4">
              <Link to="/challenges" className="text-muted-foreground hover:text-cyber-green px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2">
                <Shield className="w-4 h-4" /> Challenges
              </Link>
              <Link to="/leaderboard" className="text-muted-foreground hover:text-cyber-green px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2">
                <Trophy className="w-4 h-4" /> Leaderboard
              </Link>
              {user?.role === 'admin' && (
                <Link to="/admin" className="text-muted-foreground hover:text-electric-blue px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2">
                  <UserCog className="w-4 h-4" /> Admin
                </Link>
              )}
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground text-sm">
              Welcome, <span className="font-bold text-electric-blue">{user?.name}</span>
            </span>
            <Button
              onClick={handleLogout}
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-neon-red hover:bg-neon-red/10"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}