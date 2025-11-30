const Calculator = require('../../calculator.js');


describe('Test suite for Calculator', () => {
    let calculator;
    beforeEach(() => {
        calculator = new Calculator();
    })
    //positive cases
    describe('Testing multiply function for calculator: positive cases', () => {
        test('Should return the result of multiplication of several positive arguments', () => {
            expect(calculator.multiply(10, 2, 1)).toBe(20);
        })
        test('Should return the result of multiplication of several negative arguments', () => {
            expect(calculator.multiply(-10, -2.20, -1)).toBe(-22);
        })
        test('Should return the result of multiplication if one of the arguments is 0', () => {
            expect(calculator.multiply(20, 0)).toBe(0);
        })
    })
    //negative cases
    describe('Testing multiply function for calculator: negative cases', () => {
        test.each([
            [[10, 2, 'Number'], 'string'],
            [[-10, -2.2, null], 'null'],
            [[1, undefined], 'undefined']
        ])('Should fail when one argument is %s', (args) => {
            const result = calculator.multiply(...args);
            expect(result).toThrow(Error);
        });
    })
})