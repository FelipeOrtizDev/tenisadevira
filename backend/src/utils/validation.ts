import { z } from 'zod';

// Schemas de validação comuns
export const emailSchema = z.string().email('Email inválido');
export const passwordSchema = z.string().min(6, 'Senha deve ter pelo menos 6 caracteres');

// Schema para paginação
export const paginationSchema = z.object({
  page: z.string().transform(Number).default('1'),
  limit: z.string().transform(Number).default('10'),
});

// Schema para filtros de busca
export const searchSchema = z.object({
  q: z.string().optional(),
  brand: z.string().optional(),
  style: z.string().optional(),
  minPrice: z.string().transform(Number).optional(),
  maxPrice: z.string().transform(Number).optional(),
});

// Utilitário para validar dados
export function validateData<T>(schema: z.ZodSchema<T>, data: unknown): T {
  return schema.parse(data);
}

