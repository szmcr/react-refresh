import { describe, expect, test } from 'vitest';
import { add, multiply, subtract } from './math.helper';

describe('add', () => {
    test('should add two positives numbers', () => {


        // ! 1. Arrange
        const a = 1;
        const b = 3;

        // ! 2. Act
        const result = add(a, b);

        // ! 3. Assert
        expect(result).toBe(4);
    });

})


describe('substract', () => {
    test('should substract two positives numbers', () => {

        // ! 1. Arrange
        const a = 5;
        const b = 3;

        // ! 2. Act
        const result = subtract(a, b);

        // ! 3. Assert
        expect(result).toBe(2);
    });
});

describe('multiply', () => {
    test('should multiply two positives numbers', () => {

        // ! 1. Arrange
        const a = 5;
        const b = 3;

        // ! 2. Act
        const result = multiply(a, b);

        // ! 3. Assert
        expect(result).toBe(15);
    });
});
