import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../apperrors/apperrors';

export const validate = (schema: z.ZodObject<any>) => (
  req: Request,
  _res: Response,
  next: NextFunction
): void => {
  console.log('Body BEFORE validation:', req.body);

  const validation = schema.safeParse({
      body: req.body,
      params: req.params,
      query: req.query
    });

  if (!validation.success) {

    next(new ValidationError('Validation failed',
      validation.error.issues));
    return;
  }

  const validatedFields = Object.keys(validation.data.body ?? {});

//#region Added console.log for debugging
console.log('Fields removed:',
    Object.keys(req.body ?? {}).filter(
        field => !validatedFields.includes(field)
    )
);
//#endregion added for debugging
  req.body = validation.data.body;

  next();
};
