const Calculator = require('../../calculator.js');


describe('Test suite for Calculator', () => {
    let calculator;
    beforeEach(() => {
        calculator = new Calculator();
    })
    //positive cases

    describe('Testing substraction function for calculator: positive cases', () => {
        test('Should return the result of substraction of 2 positive arguments', () => {
            expect(calculator.subtraction(10, 2)).toBe(8);
        })
        test('Should return positive result of substraction if subtrahend is a negative number', () => {
            expect(calculator.subtraction(10, -2)).toBe(12);
        })
        test('Should return negative result of substraction if reduced is a negative number', () => {
            expect(calculator.subtraction(-100, 2)).toBe(-102);
        })
        test('Should return negative result of substraction if reduced and subtrahend are' +
            ' a negative number', () => {
            expect(calculator.subtraction(-100, -2)).toBe(-98);
        })
        test('Should return negative result of substraction if reduced < subtrahend', () => {
            expect(calculator.subtraction(100, 200)).toBe(-100);
        })
    })
    //negative cases

    describe('Testing substraction function for calculator: negative cases', () => {
        test.each([
            [['Reduced', 2], 'string reduced'],
            [[1, 'subtrahend'], 'string subtrahend'],
            [[null, 2], 'null reduced'],
            [[-100, undefined], 'undefined subtrahend']
        ])('Should fail for invalid arguments (%s)', (args) => {
            const result = calculator.subtraction(...args);
            expect(result).toThrow(Error);
        });
    })
})