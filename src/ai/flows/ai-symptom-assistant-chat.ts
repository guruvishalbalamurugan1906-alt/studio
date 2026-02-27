'use server';
/**
 * @fileOverview An AI symptom assistant chatbot that provides suggestions for potential conditions
 * and appropriate medical departments/specialists based on patient-described symptoms.
 *
 * - aiSymptomAssistantChat - A function that handles the symptom analysis and suggestion process.
 * - AISymptomAssistantChatInput - The input type for the aiSymptomAssistantChat function.
 * - AISymptomAssistantChatOutput - The return type for the aiSymptomAssistantChat function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AISymptomAssistantChatInputSchema = z.object({
  symptoms: z
    .string()
    .describe('A detailed description of the patient\'s symptoms.'),
});
export type AISymptomAssistantChatInput = z.infer<
  typeof AISymptomAssistantChatInputSchema
>;

const AISymptomAssistantChatOutputSchema = z.object({
  potentialConditions:
    z.array(z.string()).describe(
      'A list of potential medical conditions that could be associated with the described symptoms. This is not a diagnosis.'
    ),
  recommendedSpecialties:
    z.array(z.string()).describe(
      'A list of medical specialties or departments that the patient should consider consulting based on the symptoms.'
    ),
  disclaimer:
    z.string().describe(
      'A mandatory disclaimer stating that this is an AI assistant and not a substitute for professional medical advice, diagnosis, or treatment.'
    ),
});
export type AISymptomAssistantChatOutput = z.infer<
  typeof AISymptomAssistantChatOutputSchema
>;

export async function aiSymptomAssistantChat(
  input: AISymptomAssistantChatInput
): Promise<AISymptomAssistantChatOutput> {
  return aiSymptomAssistantChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiSymptomAssistantChatPrompt',
  input: { schema: AISymptomAssistantChatInputSchema },
  output: { schema: AISymptomAssistantChatOutputSchema },
  prompt: `You are an AI symptom assistant for a telehealth platform called HealConnect. Your primary role is to help patients understand their symptoms by suggesting potential conditions and appropriate medical specialties or departments they might consult.

It is CRUCIAL that you remember you are NOT a medical professional. You CANNOT provide a diagnosis, medical advice, or specific treatment recommendations. Your suggestions are purely informational and meant to guide patients toward the right type of professional.

ALWAYS include a clear disclaimer at the end of your response, emphasizing that your output is not medical advice and a consultation with a qualified healthcare provider is necessary.

Based on the following symptoms, please provide:

1. A list of potential medical conditions that might be associated with these symptoms (do not diagnose).
2. A list of recommended medical specialties or departments the patient should consider consulting.
3. A mandatory disclaimer.

Symptoms: {{{symptoms}}}`,
});

const aiSymptomAssistantChatFlow = ai.defineFlow(
  {
    name: 'aiSymptomAssistantChatFlow',
    inputSchema: AISymptomAssistantChatInputSchema,
    outputSchema: AISymptomAssistantChatOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
