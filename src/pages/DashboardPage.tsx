import React from 'react';
import { Link } from 'react-router-dom';
import { AppHeader } from '@/components/AppHeader';
import { useAuthStore } from '@/hooks/useAuthStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Shield, Trophy, ArrowRight, UserCog } from 'lucide-react';
import { cn } from '@/lib/utils';
export function DashboardPage() {
  const user = useAuthStore(s => s.user);
  const isAdmin = user?.role === 'admin';
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-12">
            <h1 className="text-3xl md:text-4xl font-bold text-cyber-green tracking-wider">
              Welcome, <span className="text-electric-blue">{user?.name}</span>
            </h1>
            <p className="mt-2 text-muted-foreground text-lg">Your mission awaits. Ready to breach the nexus?</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-secondary/30 border border-cyber-green/20">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-foreground">Your Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Total Points:</span>
                    <span className="text-2xl font-bold text-cyber-green">{user?.points ?? 0}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Challenges Solved:</span>
                    <span className="text-2xl font-bold text-electric-blue">{user?.solvedChallenges?.length ?? 0}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div className={cn("mt-10 grid grid-cols-1 gap-8", isAdmin ? "md:grid-cols-3" : "md:grid-cols-2")}>
              <Card className="bg-secondary/50 border border-electric-blue/20 shadow-glow-blue hover:border-electric-blue/50 transition-all">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-2xl font-mono text-electric-blue">Challenges</CardTitle>
                  <Shield className="w-8 h-8 text-electric-blue/70" />
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Dive into the core of the system. Test your skills against a variety of challenges.
                  </p>
                  <Button asChild className="bg-electric-blue/90 text-background hover:bg-electric-blue">
                    <Link to="/challenges">
                      Go to Challenges <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
              <Card className="bg-secondary/50 border border-cyber-green/20 shadow-glow-green hover:border-cyber-green/50 transition-all">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-2xl font-mono text-cyber-green">Leaderboard</CardTitle>
                  <Trophy className="w-8 h-8 text-cyber-green/70" />
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    See how you stack up against other operatives in real-time. Climb the ranks.
                  </p>
                  <Button asChild className="bg-cyber-green/90 text-background hover:bg-cyber-green">
                    <Link to="/leaderboard">
                      View Leaderboard <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
              {isAdmin && (
                <Card className="bg-secondary/50 border border-vibrant-purple/20 shadow-glow-purple hover:border-vibrant-purple/50 transition-all md:col-span-1">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-2xl font-mono text-vibrant-purple">Admin Panel</CardTitle>
                    <UserCog className="w-8 h-8 text-vibrant-purple/70" />
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">
                      Manage challenges, users, and system settings from the command center.
                    </p>
                    <Button asChild className="bg-vibrant-purple/90 text-background hover:bg-vibrant-purple">
                      <Link to="/admin">
                        Access Admin <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}