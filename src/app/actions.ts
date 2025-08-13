'use server';

import { personalizedContentSuggestions, type PersonalizedContentSuggestionsInput } from '@/ai/flows/personalized-content-suggestions';
import { sendContactMessage, type ContactMessageInput } from '@/ai/flows/send-contact-message';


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

export async function submitContactForm(input: ContactMessageInput) {
  try {
    const result = await sendContactMessage(input);
    if (result.success) {
      return { success: true };
    }
    return { error: 'Failed to send message. Please try again later.' };
  } catch (error) {
    console.error('Error in submitContactForm:', error);
    return { error: 'An unexpected error occurred while sending the message.' };
  }
}
