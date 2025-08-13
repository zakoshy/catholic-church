'use server';

/**
 * @fileOverview A flow for sending a contact message from the website.
 *
 * - sendContactMessage - A function that handles sending the contact message.
 * - ContactMessageInput - The input type for the sendContactMessage function.
 * - ContactMessageOutput - The return type for the sendContactMessage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContactMessageInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message.'),
  email: z.string().email().describe('The email address of the sender.'),
  subject: z.string().describe('The subject of the message.'),
  message: z.string().describe('The content of the message.'),
});
export type ContactMessageInput = z.infer<typeof ContactMessageInputSchema>;

const ContactMessageOutputSchema = z.object({
  success: z.boolean().describe('Whether the message was sent successfully.'),
});
export type ContactMessageOutput = z.infer<typeof ContactMessageOutputSchema>;

export async function sendContactMessage(input: ContactMessageInput): Promise<ContactMessageOutput> {
  return sendContactMessageFlow(input);
}

const sendContactMessageFlow = ai.defineFlow(
  {
    name: 'sendContactMessageFlow',
    inputSchema: ContactMessageInputSchema,
    outputSchema: ContactMessageOutputSchema,
  },
  async (input) => {
    // In a real application, you would integrate with an email sending service like SendGrid or Resend.
    // For this example, we'll just log the message to the console.
    console.log('New contact message received:');
    console.log(`Name: ${input.name}`);
    console.log(`Email: ${input.email}`);
    console.log(`Subject: ${input.subject}`);
    console.log(`Message: ${input.message}`);

    // Simulate a successful email send.
    return { success: true };
  }
);
