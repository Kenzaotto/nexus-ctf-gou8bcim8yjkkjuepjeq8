import React, { useState, useEffect, useMemo } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { AppHeader } from '@/components/AppHeader';
import { api } from '@/lib/api-client';
import { LeaderboardData, ScoreUpdate } from '@shared/types';
import { useAuthStore } from '@/hooks/useAuthStore';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';
const COLORS = ['#00ff84', '#00beff', '#c026d3', '#f59e0b', '#ef4444', '#3b82f6'];
export function LeaderboardPage() {
  const [data, setData] = useState<LeaderboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const currentUser = useAuthStore(s => s.user);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const leaderboardData = await api<LeaderboardData>('/api/leaderboard');
        setData(leaderboardData);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load leaderboard data.');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    const interval = setInterval(fetchData, 10000); // Auto-refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);
  const chartData = useMemo(() => {
    if (!data) return [];
    const allTimestamps = new Set<number>();
    Object.values(data).forEach(history => {
      history.forEach(update => allTimestamps.add(update.ts));
    });
    const sortedTimestamps = Array.from(allTimestamps).sort((a, b) => a - b);
    return sortedTimestamps.map(ts => {
      const dataPoint: { time: number; [key: string]: number } = { time: ts };
      Object.entries(data).forEach(([userName, history]) => {
        const lastUpdate = history
          .slice()
          .reverse()
          .find(update => update.ts <= ts);
        dataPoint[userName] = lastUpdate ? lastUpdate.points : 0;
      });
      return dataPoint;
    });
  }, [data]);
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background/80 backdrop-blur-sm border border-electric-blue/50 p-4 rounded-lg shadow-glow-blue">
          <p className="label text-electric-blue">{`${format(new Date(label), 'PPpp')}`}</p>
          {payload.map((pld: any) => (
            <div key={pld.dataKey} style={{ color: pld.color }}>
              {pld.dataKey}: {pld.value} points
            </div>
          ))}
        </div>
      );
    }
    return null;
  };
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-12">
            <h1 className="text-3xl font-bold text-cyber-green tracking-wider mb-8">Leaderboard</h1>
            <div className="bg-secondary/30 border border-cyber-green/20 rounded-lg p-6 shadow-glow-green h-[60vh]">
              {loading ? (
                <Skeleton className="w-full h-full bg-secondary/50" />
              ) : error ? (
                <div className="w-full h-full flex items-center justify-center text-neon-red font-mono">{error}</div>
              ) : !data || Object.keys(data).length === 0 ? (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground font-mono">No data available. Start solving challenges!</div>
              ) : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 255, 132, 0.1)" />
                    <XAxis
                      dataKey="time"
                      tickFormatter={(unixTime) => format(new Date(unixTime), 'HH:mm')}
                      stroke="rgba(0, 190, 255, 0.5)"
                    />
                    <YAxis stroke="rgba(0, 190, 255, 0.5)" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend wrapperStyle={{ color: '#fff' }} />
                    {Object.keys(data).map((userName, index) => (
                      <Line
                        key={userName}
                        type="monotone"
                        dataKey={userName}
                        stroke={COLORS[index % COLORS.length]}
                        strokeWidth={userName === currentUser?.name ? 4 : 2}
                        dot={false}
                        activeDot={{ r: 8 }}
                        strokeOpacity={userName === currentUser?.name ? 1 : 0.7}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}