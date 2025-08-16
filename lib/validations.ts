import { z } from 'zod';

// Simple E.164 phone validation (+491234567890)
export const phoneSchema = z.object({
  phone: z
    .string()
    .min(6, 'Bitte Telefonnummer eingeben')
    .regex(/^\+?[1-9]\d{6,14}$/u, 'Bitte gültige Nummer im E.164-Format angeben'),
});

export type PhonePayload = z.infer<typeof phoneSchema>;


