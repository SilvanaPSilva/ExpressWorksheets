import { createCarZSchema } from "../../src/models/cars";

const validCar = {
    "Make": "Una",
    "Model": "0871234567",
    "Year": 1980
}

describe('Test Car Validation', () => {
    it('Should pass for the following valid data', () => {
        expect(() => createCarZSchema.parse(
            {body: validCar})).not.toThrow();
    });

  it('Should pass for the following valid data - no date', () => {
        expect(() => createCarZSchema.parse({
            body: { ...validCar, "Year": undefined }
        })).not.toThrow();
    });

        it('Should fail for the too early Year ', () => {

        expect(() => createCarZSchema.parse({
            body: { ...validCar, "Year": 1949 }
        })).toThrow();
    });

    it('Should fail for the unparsaable Year ', () => {

        expect(() => createCarZSchema.parse(
            { body: { ...validCar, "Year": 'wrong year' } })).toThrow();
    });

    it('Should fail for the missing Make ', () => {

        expect(() => createCarZSchema.parse(
            { body: { ...validCar, "Make": undefined } })).toThrow();
    });

    it('Should fail for the missing Model ', () => {

        expect(() => createCarZSchema.parse(
            { body: { ...validCar, "Model": '' } })).toThrow();
    });
});
