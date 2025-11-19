import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Sheet, SheetTrigger } from '@/components/ui/sheet';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { api } from '@/lib/api-client';
import { Challenge, User } from '@shared/types';
import { HackerToolkit } from './HackerToolkit';
import { Wrench } from 'lucide-react';
interface ChallengeModalProps {
  challenge: Challenge | null;
  isOpen: boolean;
  onClose: () => void;
  onChallengeSolved: (challengeId: string, updatedUser: User) => void;
}
const flagSchema = z.object({
  flag: z.string().min(1, 'Flag cannot be empty.'),
});
type FlagFormValues = z.infer<typeof flagSchema>;
export function ChallengeModal({ challenge, isOpen, onClose, onChallengeSolved }: ChallengeModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<FlagFormValues>({
    resolver: zodResolver(flagSchema),
    defaultValues: { flag: '' },
  });
  const onSubmit = async (values: FlagFormValues) => {
    if (!challenge) return;
    setIsLoading(true);
    try {
      const result = await api<{ message: string; user: User }>(`/api/challenges/${challenge.id}/submit`, {
        method: 'POST',
        body: JSON.stringify(values),
      });
      toast.success(result.message);
      if (result.user) {
        onChallengeSolved(challenge.id, result.user);
      }
      form.reset();
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };
  if (!challenge) return null;
  return (
    <Sheet>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="sm:max-w-2xl bg-background/80 backdrop-blur-sm border-cyber-green/50 text-foreground">
          <DialogHeader>
            <DialogTitle className="text-2xl text-cyber-green font-mono">{challenge.title}</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              {challenge.category} - {challenge.points} points
            </DialogDescription>
          </DialogHeader>
          <div className="prose prose-invert max-w-none text-muted-foreground my-4 whitespace-pre-wrap">
            <p>{challenge.description}</p>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="flag"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-cyber-green/80">Submit Flag</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="nexus{...}"
                        {...field}
                        className="bg-secondary/50 border-cyber-green/30 focus:ring-cyber-green focus:border-cyber-green font-mono"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col sm:flex-row gap-2">
                <SheetTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full sm:w-auto border-electric-blue/50 text-electric-blue hover:bg-electric-blue/10 hover:text-electric-blue"
                  >
                    <Wrench className="w-4 h-4 mr-2" />
                    Open Toolkit
                  </Button>
                </SheetTrigger>
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-cyber-green/90 text-background hover:bg-cyber-green hover:shadow-glow-green transition-all"
                >
                  {isLoading ? 'Verifying...' : 'Submit'}
                </Button>
              </div>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
      <HackerToolkit />
    </Sheet>
  );
}