import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNavigate } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useAuthStore } from '@/hooks/useAuthStore';
import { api } from '@/lib/api-client';
import { Toaster, toast } from '@/components/ui/sonner';
import { User } from '@shared/types';
const formSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters.'),
  pin: z.string().min(4, 'PIN must be 4-6 digits.').max(6, 'PIN must be 4-6 digits.').regex(/^\d+$/, 'PIN must be a number.'),
});
type AuthFormValues = z.infer<typeof formSchema>;
export function AuthModal() {
  const isAuthModalOpen = useAuthStore(s => s.isAuthModalOpen);
  const authModalMode = useAuthStore(s => s.authModalMode);
  const closeAuthModal = useAuthStore(s => s.closeAuthModal);
  const loginAction = useAuthStore(s => s.login);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [username, setUsername] = useState('');
  const navigate = useNavigate();
  const form = useForm<AuthFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      pin: '',
    },
  });
  useEffect(() => {
    if (!isAuthModalOpen) {
      form.reset();
      setIsLoading(false);
      setShowSuccessMessage(false);
      setUsername('');
    }
  }, [isAuthModalOpen, form]);
  const onSubmit = async (values: AuthFormValues) => {
    setIsLoading(true);
    try {
      const endpoint = authModalMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const { user, token } = await api<{ user: User; token: string }>(endpoint, {
        method: 'POST',
        body: JSON.stringify(values),
      });
      setUsername(user.name);
      setShowSuccessMessage(true);
      setTimeout(() => {
        loginAction(user, token);
        navigate('/dashboard');
      }, 2500);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'An unknown error occurred.');
      setIsLoading(false);
    }
  };
  return (
    <>
    <Dialog open={isAuthModalOpen} onOpenChange={closeAuthModal}>
      <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-sm border-cyber-green/50 text-foreground">
        {!showSuccessMessage ? (
          <>
            <DialogHeader>
              <DialogTitle className="text-2xl text-cyber-green font-mono">
                {authModalMode === 'login' ? 'User Login' : 'Create Account'}
              </DialogTitle>
              <DialogDescription className="text-muted-foreground">
                {authModalMode === 'login' ? 'Enter your credentials to access the Nexus.' : 'Create your operative profile.'}
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-cyber-green/80">Username</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="hacker_handle"
                          {...field}
                          className="bg-secondary/50 border-cyber-green/30 focus:ring-cyber-green focus:border-cyber-green"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pin"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-cyber-green/80">PIN</FormLabel>
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="4-6 digit PIN"
                          {...field}
                          className="bg-secondary/50 border-cyber-green/30 focus:ring-cyber-green focus:border-cyber-green"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-cyber-green/90 text-background hover:bg-cyber-green hover:shadow-glow-green transition-all"
                >
                  {isLoading ? 'Authenticating...' : (authModalMode === 'login' ? 'Sign In' : 'Register')}
                </Button>
              </form>
            </Form>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center p-8 min-h-[200px]">
            <TypeAnimation
              sequence={[
                `Access Granted.\nWelcome back, ${username}.`,
                2000,
              ]}
              wrapper="div"
              speed={50}
              className="text-cyber-green font-mono text-center text-lg whitespace-pre-wrap"
              cursor={true}
            />
          </div>
        )}
      </DialogContent>
    </Dialog>
    <Toaster theme="dark" richColors closeButton />
    </>
  );
}