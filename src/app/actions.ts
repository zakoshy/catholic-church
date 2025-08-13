'use server';

import { personalizedContentSuggestions, type PersonalizedContentSuggestionsInput } from '@/ai/flows/personalized-content-suggestions';

export async function getPersonalizedSuggestions(input: PersonalizedContentSuggestionsInput) {
  try {
    const result = await personalizedContentSuggestions(input);
    if (!result.suggestedCommunities && !result.suggestedEvents && !result.suggestedResources) {
      return { error: 'Could not generate suggestions based on the provided input. Please try being more specific.' };
    }
    return { data: result };
  } catch (error) {
    console.error('Error in getPersonalizedSuggestions:', error);
    return { error: 'An unexpected error occurred while generating suggestions. Please try again later.' };
  }
}
