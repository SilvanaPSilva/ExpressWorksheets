import request from "supertest";
import { app } from "../../src/app";
import mongoose from 'mongoose';
// import { connectDB } from "../../src/config/database";

// beforeAll(async () => {
// await connectDB();
// });


describe('GET /cars', () => {
    it('Returns all cars', async () => {
        const response = await request(app)        
        .get('/api/v1/cars');

        expect(response.status).toBe(200);

    });

});

describe('Car CRUD lifecycle', () => {
  it('Should create, retrieve, update and delete a car', async () => {
    const carData = {
      Make: 'Test Make',
      Model: 'Test Model',
      Year: 2020
    };

    let carId: string | undefined;

    try {
      // 1. Create a car
      const created = await request(app)
        .post('/api/v1/cars')
        .set('x-api-key', 'blahblah')
        .send(carData);

      carId = created.body._id;

      expect(created.status).toBe(201);
      expect(carId).toEqual(expect.any(String));
      expect(created.body).toMatchObject(carData);

      // 2. Retrieve it and check its data
      const retrieved = await request(app)
        .get(`/api/v1/cars/${carId}`);

      expect(retrieved.status).toBe(200);
      expect(retrieved.body).toMatchObject({
        _id: carId,
        ...carData
      });

      // 3. Update it
      const updatedData = {
        ...carData,
        Year: 2021
      };

      const updated = await request(app)
        .put(`/api/v1/cars/${carId}`)
        .set('x-api-key', 'blahblah')
        .send(updatedData);

      expect(updated.status).toBe(200);
      expect(updated.body).toMatchObject({
        _id: carId,
        ...updatedData
      });

      // 4. Delete it
      const deleted = await request(app)
        .delete(`/api/v1/cars/${carId}`)
        .set('x-api-key', 'blahblah');

      expect(deleted.status).toBe(200);
      expect(deleted.body.message).toBe('Car deleted successfully');
      expect(deleted.body.data._id).toBe(carId);

      // 5. Confirm that it no longer exists
      const missing = await request(app)
        .get(`/api/v1/cars/${carId}`);

      expect(missing.status).toBe(404);
      expect(missing.body.message).toBe('Car not found');
    } finally {
      // Clean up this test's car even if an assertion fails
      if (carId) {
        await request(app)
          .delete(`/api/v1/cars/${carId}`)
          .set('x-api-key', 'blahblah');
      }
    }
  });
});
//test no api key for post request
describe('Car API error responses', () => {
  it('Should reject a POST without an API key', async () => {
    const response = await request(app)
      .post('/api/v1/cars')
      .send({
        Make: 'Test Make',
        Model: 'Test Model',
        Year: 2020
      });

    expect(response.status).toBe(401);
    expect(response.body.message)
    .toBe('Unauthorized: Missing api-key header');
  });
  //test invalid year for POST REQUEST
  it('Should reject a POST with an invalid year', async () => {
  const response = await request(app)
    .post('/api/v1/cars')
    .set('x-api-key', 'blahblah')
    .send({
      Make: 'Test Make',
      Model: 'Test Model',
      Year: 1940
    });
  expect(response.status).toBe(400);
  expect(response.body.message).toBe('Validation failed');
  expect(response.body.errors).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        path: ['body', 'Year'],
        code: 'too_small'
      })
    ])    
  );  
});
  //Delete inexisting car
  it('Should return 404 when deleting a non-existent car', async () => {
  const missingId = new mongoose.Types.ObjectId().toString();
  const response = await request(app)
    .delete(`/api/v1/cars/${missingId}`);

  expect(response.status).toBe(404);
  expect(response.body.message).toBe('Car not found');
});
//test invalid year for PUT REQUEST
it('Should return 404 when updating a non-existent car', async () => {
  const missingId = new mongoose.Types.ObjectId().toString();
  const response = await request(app)
    .put(`/api/v1/cars/${missingId}`)
    .set('x-api-key', 'blahblah')
    .send({
      Make: 'Test Make',
      Model: 'Test Model',
      Year: 2020
    });

  expect(response.status).toBe(404);
  expect(response.body.message).toBe('Car not found');
});
//test unauthorized PUT REQUEST
it('Should return 401 when updating a car without an API key', async () => {
  const missingId = new mongoose.Types.ObjectId().toString();
  const response = await request(app)
    .put(`/api/v1/cars/${missingId}`)
    //.set('x-api-key', 'blahblah')
    .send({
      Make: 'Test Make',
      Model: 'Test Model',
      Year: 2020
    });

  expect(response.status).toBe(401);
  expect(response.body.message).toBe('Unauthorized: Missing api-key header');
  
});
//test invalid year for PUT REQUEST
it('Should return 400 when updating a car with an invalid year', async () => {
  const missingId = new mongoose.Types.ObjectId().toString();
  const response = await request(app)
    .put(`/api/v1/cars/${missingId}`)
    .set('x-api-key', 'blahblah')
    .send({
      Make: 'Test Make',
      Model: 'Test Model',
      Year: 'abc'
    });

  expect(response.status).toBe(400);
  expect(response.body.message).toBe('Validation failed');
  expect(response.body.errors).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        path: ['body', 'Year'],
        code: 'invalid_type'
      })
    ])
  );
});
});