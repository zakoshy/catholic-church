'use server';

/**
 * @fileOverview Personalized content suggestions AI agent.
 *
 * - personalizedContentSuggestions - A function that handles the personalized content suggestions process.
 * - PersonalizedContentSuggestionsInput - The input type for the personalizedContentSuggestions function.
 * - PersonalizedContentSuggestionsOutput - The return type for the personalizedContentSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedContentSuggestionsInputSchema = z.object({
  userInterests: z.string().describe('A comma-separated list of the user interests.'),
  pastInteractions: z.string().describe('A description of the users past interactions with the church, including events attended, communities joined, and resources accessed.'),
});
export type PersonalizedContentSuggestionsInput = z.infer<typeof PersonalizedContentSuggestionsInputSchema>;

const PersonalizedContentSuggestionsOutputSchema = z.object({
  suggestedEvents: z.string().describe('A comma-separated list of suggested events based on the users interests and past interactions.'),
  suggestedCommunities: z.string().describe('A comma-separated list of suggested communities based on the users interests and past interactions.'),
  suggestedResources: z.string().describe('A comma-separated list of suggested resources based on the users interests and past interactions.'),
});
export type PersonalizedContentSuggestionsOutput = z.infer<typeof PersonalizedContentSuggestionsOutputSchema>;

export async function personalizedContentSuggestions(input: PersonalizedContentSuggestionsInput): Promise<PersonalizedContentSuggestionsOutput> {
  return personalizedContentSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedContentSuggestionsPrompt',
  input: {schema: PersonalizedContentSuggestionsInputSchema},
  output: {schema: PersonalizedContentSuggestionsOutputSchema},
  prompt: `You are an AI assistant that suggests relevant events, communities, and resources within the church based on the users interests and past interactions.

  User Interests: {{{userInterests}}}
  Past Interactions: {{{pastInteractions}}}

  Suggest events, communities, and resources that the user may be interested in.
  Format the response as a comma-separated list for each category.
  `,
});

const personalizedContentSuggestionsFlow = ai.defineFlow(
  {
    name: 'personalizedContentSuggestionsFlow',
    inputSchema: PersonalizedContentSuggestionsInputSchema,
    outputSchema: PersonalizedContentSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
