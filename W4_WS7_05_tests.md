## 01 | 401 - Unauthorized

Authentication credentials ***are missin***g or invalid

[tests\integration\cars.test.ts](C:\Users\lis-c\ExpressWorksheets\ExpressWorksheets\tests\integration\cars.test.ts)

```TypeScript
describe('Car API error responses', () => {
  it('should reject a POST without an API key', async () => {
    const response = await request(app)
      .post('/api/v1/cars')
      .send({
        make: 'Test Make',
        model: 'Test Model',
        year: 2020
      });

    expect(response.status).toBe(401);
    expect(response.body.message).toBe(
      'Unauthorized: Missing api-key header'
    );
  });
});
```


```Shell
npm run test -- tests/integration/cars.test.ts
```


## 02 | 400 - Bad Request

POST whit api-key, but invalid data

[tests\integration\cars.test.ts](C:\Users\lis-c\ExpressWorksheets\ExpressWorksheets\tests\integration\cars.test.ts)

```TypeScript
it('should reject a POST with an invalid year', async () => {
  const response = await request(app)
    .post('/api/v1/cars')
    .set('x-api-key', 'blahblah')
    .send({
      make: 'Test Make',
      model: 'Test Model',
      year: 1940
    });  expect(response.status).toBe(400);
  expect(response.body.message).toBe('Validation failed');
  expect(response.body.errors).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        path: ['year'],
        code: 'too_small'
      })
    ])
  );
});
```



## 03 | 404 - Not found

PUT whitwhit api-key, but invalid data

[tests\integration\cars.test.ts](C:\Users\lis-c\ExpressWorksheets\ExpressWorksheets\tests\integration\cars.test.ts)

```typescript
//test invalid year for PUT REQUEST
it('should return 404 when updating a non-existent car', async () => {
  const missingId = new mongoose.Types.ObjectId().toString();

  const response = await request(app)
    .put(`/api/v1/cars/${missingId}`)
    .set('x-api-key', 'blahblah')
    .send({
      make: 'Test Make',
      model: 'Test Model',
      year: 2020
    });

  expect(response.status).toBe(404);
  expect(response.body.message).toBe('Car not found');
});
```


## 04 | 404 - Not found

DELETE inexistent car

[tests\integration\cars.test.ts](C:\Users\lis-c\ExpressWorksheets\ExpressWorksheets\tests\integration\cars.test.ts)
