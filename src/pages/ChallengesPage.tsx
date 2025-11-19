import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { ChallengeCard } from '@/components/ChallengeCard';
import { ChallengeModal } from '@/components/ChallengeModal';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api-client';
import { Challenge, User } from '@shared/types';
import { useAuthStore } from '@/hooks/useAuthStore';
import { cn } from '@/lib/utils';
export function ChallengesPage() {
  const [challenges, setChallenges] = useState<Challenge[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const user = useAuthStore(s => s.user);
  const updateUser = useAuthStore(s => s.updateUser);
  const fetchChallenges = useCallback(async () => {
    try {
      const { items } = await api<{ items: Challenge[] }>('/api/challenges');
      setChallenges(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load challenges.');
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchChallenges();
  }, [fetchChallenges]);
  const categories = useMemo(() => {
    const allCategories = challenges.map(c => c.category);
    return ['All', ...Array.from(new Set(allCategories))];
  }, [challenges]);
  const filteredChallenges = useMemo(() => {
    if (selectedCategory === 'All') {
      return challenges;
    }
    return challenges.filter(c => c.category === selectedCategory);
  }, [challenges, selectedCategory]);
  const handleViewChallenge = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedChallenge(null);
  };
  const handleChallengeSolved = useCallback((challengeId: string, updatedUser: User) => {
    updateUser(updatedUser);
  }, [updateUser]);
  const solvedChallengeIds = new Set(user?.solvedChallenges || []);
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
              <h1 className="text-3xl font-bold text-cyber-green tracking-wider">Challenges</h1>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <Button
                    key={category}
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      'font-mono border-2 rounded-none transition-all',
                      selectedCategory === category
                        ? 'bg-cyber-green text-black border-cyber-green'
                        : 'text-muted-foreground border-transparent hover:border-cyber-green/50 hover:text-cyber-green'
                    )}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Skeleton key={i} className="h-64 bg-secondary/50" />
                ))}
              </div>
            ) : error ? (
              <div className="text-center text-neon-red font-mono">{error}</div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {filteredChallenges.map((challenge) => (
                  <ChallengeCard
                    key={challenge.id}
                    challenge={challenge}
                    onView={handleViewChallenge}
                    isSolved={solvedChallengeIds.has(challenge.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
      <ChallengeModal
        challenge={selectedChallenge}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onChallengeSolved={handleChallengeSolved}
      />
    </div>
  );
}