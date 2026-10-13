## Unit Testing Car Validation

**Purpose:** test the Zod validation rules independently of HTTP requests and the database.

### 1. Create the Test File

Create:

```text
tests/unit/validateCar.test.ts
```

Import the schema and define valid test data:

```ts
import { createCarZSchema } from "../../src/models/cars";

const validCar = {
  make: "Una",
  model: "0871234567",
  year: 1980
};
```

These values are accepted because `make` and `model` are non-empty strings and `year` is at least `1950`.

### 2. Add the Tests

```ts
describe('Test Car Validation', () => {
  it('should accept valid data', () => {
    expect(() => createCarZSchema.parse(validCar)).not.toThrow();
  });

  it('should accept data without a year', () => {
    expect(() => createCarZSchema.parse({
      ...validCar,
      year: undefined
    })).not.toThrow();
  });

  it('should reject a year below 1950', () => {
    expect(() => createCarZSchema.parse({
      ...validCar,
      year: 1949
    })).toThrow();
  });

  it('should reject a year that is not a number', () => {
    expect(() => createCarZSchema.parse({
      ...validCar,
      year: 'wrong year'
    })).toThrow();
  });

  it('should reject data without a make', () => {
    expect(() => createCarZSchema.parse({
      ...validCar,
      make: undefined
    })).toThrow();
  });

  it('should reject an empty model', () => {
    expect(() => createCarZSchema.parse({
      ...validCar,
      model: ''
    })).toThrow();
  });
});
```

### Understanding the Syntax

| Code               | Meaning                                                 |
| ------------------ | ------------------------------------------------------- |
| `describe(...)`  | Groups related tests                                    |
| `it(...)`        | Defines one test case                                   |
| `...validCar`    | Copies the valid data before overriding a field         |
| `undefined`      | Simulates a field that was not provided                 |
| `.parse(...)`    | Validates the data and throws an error if it is invalid |
| `.not.toThrow()` | Expects validation to accept the data                   |
| `.toThrow()`     | Expects validation to reject the data                   |

**A test passes when the actual behaviour matches the expected behaviour.** Therefore, a test of invalid data passes when Zod rejects it as expected.

Unlike `safeParse()`, which returns a success or failure object, `parse()` throws an error when validation fails.

### Expected Results

| Test data              | Expected validation result        |
| ---------------------- | --------------------------------- |
| Valid car              | Accepted                          |
| No`year`             | Accepted — the field is optional |
| `year: 1949`         | Rejected — below the minimum     |
| `year: 'wrong year'` | Rejected — not a number          |
| No`make`             | Rejected — required field        |
| `model: ''`          | Rejected — empty string          |

The worksheet calls the year a “date” in some descriptions. Its final test is also labelled “missing make”, but the code actually tests an **empty model**.

### 3. Run the Tests

Run all tests:

```bash
npm run test
```

Run only this test file:

```bash
npm run test -- tests/unit/validateCar.test.ts
```

`filename` in the worksheet is a placeholder for the actual file path. The `--` passes that path to Vitest.

### Observed Result

```text
Test Files  1 passed (1)
     Tests  6 passed (6)
```

All six tests passed. This confirms that the schema accepted valid data and rejected the tested invalid data.

**These unit tests did not send HTTP requests or save cars to MongoDB.**
