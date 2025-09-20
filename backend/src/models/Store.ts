import { z } from 'zod';

export const CreateStoreSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  url: z.string().url('URL inválida'),
  logoUrl: z.string().url('URL do logo inválida').optional(),
  isActive: z.boolean().default(true),
});

export const UpdateStoreSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').optional(),
  url: z.string().url('URL inválida').optional(),
  logoUrl: z.string().url('URL do logo inválida').optional(),
  isActive: z.boolean().optional(),
});

export type CreateStoreInput = z.infer<typeof CreateStoreSchema>;
export type UpdateStoreInput = z.infer<typeof UpdateStoreSchema>;

