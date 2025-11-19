import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Lock } from 'lucide-react';
import { Challenge } from '@shared/types';
interface ChallengeCardProps {
  challenge: Challenge;
  onView: (challenge: Challenge) => void;
  isSolved: boolean;
}
export function ChallengeCard({ challenge, onView, isSolved }: ChallengeCardProps) {
  const categoryColor = (category: string) => {
    switch (category.toLowerCase()) {
      case 'cryptography':
        return 'bg-electric-blue/20 text-electric-blue border-electric-blue/30';
      case 'forensics':
        return 'bg-vibrant-purple/20 text-vibrant-purple border-vibrant-purple/30';
      case 'web exploitation':
        return 'bg-neon-red/20 text-neon-red border-neon-red/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className={`bg-secondary/30 border transition-all duration-300 ${isSolved ? 'border-cyber-green/50 shadow-glow-green' : 'border-electric-blue/20 hover:border-electric-blue/50 hover:shadow-glow-blue'}`}>
        <CardHeader>
          <div className="flex justify-between items-start">
            <CardTitle className="text-xl font-bold text-foreground font-mono">{challenge.title}</CardTitle>
            {isSolved && <CheckCircle className="w-6 h-6 text-cyber-green" />}
          </div>
          <div className="flex items-center justify-between text-sm pt-2">
            <Badge variant="outline" className={categoryColor(challenge.category)}>
              {challenge.category}
            </Badge>
            <span className="font-bold text-cyber-green">{challenge.points} pts</span>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground text-sm line-clamp-2 h-10">
            {challenge.description}
          </p>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => onView(challenge)}
            className="w-full bg-electric-blue/80 text-background hover:bg-electric-blue hover:shadow-glow-blue transition-all"
            disabled={isSolved}
          >
            {isSolved ? 'Solved' : 'View Challenge'}
            {!isSolved && <Lock className="w-4 h-4 ml-2" />}
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}