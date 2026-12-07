import { Schema, model } from 'mongoose';
import { z } from 'zod';

export interface ICar {
  Make: string;
  Model: string;
  Year?: number;
}

const carSchema = new Schema<ICar>(
  {
    Make: { type: String, required: true },
    Model: { type: String, required: true },
    Year: { type: Number, required: false, min: 1950 },
  },
  { timestamps: true }
);
/**
 * @openapi
 * components:
 *   schemas:
 *     CreateCarInput:
 *       type: object
 *       required:
 *         - Make
 *         - Model
 *       properties:
 *         Make:
 *           type: string
 *           minLength: 1
 *           example: Renault
 *         Model:
 *           type: string
 *           minLength: 1
 *           example: Megane
 *         year:
 *           type: number
 *           minimum: 1950
 *           example: 2010
 */
export const createCarZSchema = z.object({
  body: z.object({
    Make: z.string().min(1),
    Model: z.string().min(1),
    Year: z.number().min(1950).optional(),
  })
});

export const updateCarZSchema = z.object({
  body: z.object({
    Make: z.string().min(1),
    Model: z.string().min(1),
    Year: z.number().min(1950).optional(),
  })
});

export const CarModel = model<ICar>('Car', carSchema);

export const carParamsSchema = z.object({
  params: z.object({
    id: z
      .string()
      .regex(/^[0-9a-fA-F]{24}$/, 'Invalid ObjectId')
  })
});

