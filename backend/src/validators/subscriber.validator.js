import { z } from 'zod';

export const subscribeSchema = z.object({
  email: z.email({ error: 'Invalid email Address' })
});
