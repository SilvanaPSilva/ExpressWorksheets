## Set up your Model

1. Create a **folder called **models** and a **file called cars.ts** in that folder.**

* For now we are going to keep **two bits of data** about a **car**, the **make** and the car **model**.

```JavaScript
  {
    make: { type: String, required: true },
    model: { type: String, required: true },
  }
```

* We are using an ***Object Data Modelling library called Mongoose***. This acts as an interface between MongoDB and the server. ***It serves a function similar  to Entity Framework in .NET***

```JavaScript
import { Schema, model } from 'mongoose';

export interface ICar {
  make: string;
  model: string;
}

const carSchema = new Schema<ICar>(
  {
    make: { type: String, required: true },
    model: { type: String, required: true },
  },
  { timestamps: true }
);

export const CarModel = model<ICar>('Car', carSchema);
```
