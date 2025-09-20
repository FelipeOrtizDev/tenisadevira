import { z } from 'zod';

export const CreatePriceSchema = z.object({
  sneakerId: z.string().min(1, 'ID do tênis é obrigatório'),
  storeId: z.string().min(1, 'ID da loja é obrigatório'),
  price: z.number().positive('Preço deve ser positivo'),
  originalPrice: z.number().positive('Preço original deve ser positivo').optional(),
  currency: z.string().default('BRL'),
  productUrl: z.string().url('URL do produto inválida'),
  isAvailable: z.boolean().default(true),
});

export const UpdatePriceSchema = z.object({
  price: z.number().positive('Preço deve ser positivo').optional(),
  originalPrice: z.number().positive('Preço original deve ser positivo').optional(),
  currency: z.string().optional(),
  productUrl: z.string().url('URL do produto inválida').optional(),
  isAvailable: z.boolean().optional(),
});

export type CreatePriceInput = z.infer<typeof CreatePriceSchema>;
export type UpdatePriceInput = z.infer<typeof UpdatePriceSchema>;

