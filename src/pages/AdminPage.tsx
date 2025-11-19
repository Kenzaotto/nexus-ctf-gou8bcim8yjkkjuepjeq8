import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { AppHeader } from '@/components/AppHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { api } from '@/lib/api-client';
import { useAuthStore } from '@/hooks/useAuthStore';
import { UserManagementTable } from '@/components/UserManagementTable';
const challengeSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  category: z.string().min(1, 'Category is required.'),
  points: z.coerce.number().int().min(1, 'Points must be a positive number.'),
  flag: z.string().min(5, 'Flag must be at least 5 characters.'),
  adminPassword: z.string().min(1, 'Admin password is required.'),
});
type ChallengeFormValues = z.output<typeof challengeSchema>;
function CreateChallengeForm() {
  const [isLoading, setIsLoading] = useState(false);
  const token = useAuthStore(s => s.token);
  const form = useForm<ChallengeFormValues>({
    resolver: zodResolver(challengeSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
      points: 100,
      flag: 'nexus{}',
      adminPassword: '',
    },
  });
  const onSubmit = async (values: ChallengeFormValues) => {
    setIsLoading(true);
    try {
      await api('/api/challenges', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        body: JSON.stringify(values),
      });
      toast.success('Challenge created successfully!');
      form.reset();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to create challenge.');
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Card className="max-w-2xl mx-auto bg-secondary/30 border border-electric-blue/20 shadow-glow-blue">
      <CardHeader>
        <CardTitle className="text-xl font-mono text-electric-blue">Create New Challenge</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField control={form.control} name="title" render={({ field }) => (
              <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl><Input placeholder="Challenge Title" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="description" render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl><Textarea placeholder="Detailed challenge description..." {...field} rows={4} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="category" render={({ field }) => (
              <FormItem>
                <FormLabel>Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger></FormControl>
                  <SelectContent>
                    <SelectItem value="Cryptography">Cryptography</SelectItem>
                    <SelectItem value="Forensics">Forensics</SelectItem>
                    <SelectItem value="Web Exploitation">Web Exploitation</SelectItem>
                    <SelectItem value="Reverse Engineering">Reverse Engineering</SelectItem>
                    <SelectItem value="Miscellaneous">Miscellaneous</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="points" render={({ field }) => (
              <FormItem>
                <FormLabel>Points</FormLabel>
                <FormControl><Input type="number" placeholder="100" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="flag" render={({ field }) => (
              <FormItem>
                <FormLabel>Flag</FormLabel>
                <FormControl><Input placeholder="nexus{...}" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="adminPassword" render={({ field }) => (
              <FormItem>
                <FormLabel>Admin Password</FormLabel>
                <FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit" disabled={isLoading} className="w-full bg-cyber-green/90 text-background hover:bg-cyber-green hover:shadow-glow-green transition-all">
              {isLoading ? 'Creating...' : 'Create Challenge'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
export function AdminPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppHeader />
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-12">
            <h1 className="text-3xl font-bold text-cyber-green tracking-wider mb-8">Admin Panel</h1>
            <Tabs defaultValue="challenges" className="w-full">
              <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto">
                <TabsTrigger value="challenges">Manage Challenges</TabsTrigger>
                <TabsTrigger value="users">Manage Users</TabsTrigger>
              </TabsList>
              <TabsContent value="challenges" className="mt-6">
                <CreateChallengeForm />
              </TabsContent>
              <TabsContent value="users" className="mt-6">
                <UserManagementTable />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}