import { z } from 'zod';

export const CreateSneakerSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório'),
  brand: z.string().min(1, 'Marca é obrigatória'),
  model: z.string().min(1, 'Modelo é obrigatório'),
  description: z.string().optional(),
  imageUrl: z.string().url('URL da imagem inválida').optional(),
  style: z.string().optional(),
});

export const UpdateSneakerSchema = z.object({
  name: z.string().min(1, 'Nome é obrigatório').optional(),
  brand: z.string().min(1, 'Marca é obrigatória').optional(),
  model: z.string().min(1, 'Modelo é obrigatório').optional(),
  description: z.string().optional(),
  imageUrl: z.string().url('URL da imagem inválida').optional(),
  style: z.string().optional(),
});

export const SneakerSearchSchema = z.object({
  q: z.string().optional(),
  brand: z.string().optional(),
  style: z.string().optional(),
  minPrice: z.string().transform(Number).optional(),
  maxPrice: z.string().transform(Number).optional(),
  page: z.string().transform(Number).default('1'),
  limit: z.string().transform(Number).default('10'),
});

export type CreateSneakerInput = z.infer<typeof CreateSneakerSchema>;
export type UpdateSneakerInput = z.infer<typeof UpdateSneakerSchema>;
export type SneakerSearchInput = z.infer<typeof SneakerSearchSchema>;

