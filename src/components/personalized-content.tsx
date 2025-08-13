'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { getPersonalizedSuggestions } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Lightbulb, Loader2, AlertTriangle, Sparkles } from 'lucide-react';
import type { PersonalizedContentSuggestionsOutput } from '@/ai/flows/personalized-content-suggestions';

const formSchema = z.object({
  userInterests: z.string().min(3, 'Please tell us at least one interest.'),
  pastInteractions: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function PersonalizedContent() {
  const [suggestions, setSuggestions] = useState<PersonalizedContentSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userInterests: '',
      pastInteractions: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setError(null);
    setSuggestions(null);
    
    const result = await getPersonalizedSuggestions(values);

    if (result.error) {
      setError(result.error);
    } else if (result.data) {
      setSuggestions(result.data);
    }
    setIsLoading(false);
  }

  const renderSuggestions = (title: string, items: string | undefined) => {
    if (!items) return null;
    const itemList = items.split(',').map(item => item.trim()).filter(Boolean);
    if (itemList.length === 0) return null;

    return (
      <div className="mb-4">
        <h3 className="text-lg font-semibold font-body mb-2 text-primary">{title}</h3>
        <div className="flex flex-wrap gap-2">
          {itemList.map((item, index) => (
            <Badge key={index} variant="secondary" className="text-md">{item}</Badge>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto w-full max-w-3xl">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="userInterests"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Your Interests</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Volunteering, Youth Ministry, Bible Study" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="pastInteractions"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-lg">Your Involvement (Optional)</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., Attended the last parish fundraiser, member of the choir" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="mr-2 h-4 w-4" />
                Get Recommendations
              </>
            )}
          </Button>
        </form>
      </Form>

      <div className="mt-8">
        {error && (
          <Card className="border-destructive bg-destructive/10">
            <CardHeader className="flex-row items-center gap-4 space-y-0">
              <AlertTriangle className="h-6 w-6 text-destructive" />
              <CardTitle className="text-destructive">An Error Occurred</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-destructive">{error}</p>
            </CardContent>
          </Card>
        )}
        {suggestions && (
          <Card className="bg-primary/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-2xl font-headline">
                <Lightbulb className="h-6 w-6 text-primary" />
                Your Personalized Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {renderSuggestions('Suggested Events', suggestions.suggestedEvents)}
              {renderSuggestions('Suggested Communities', suggestions.suggestedCommunities)}
              {renderSuggestions('Suggested Resources', suggestions.suggestedResources)}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
