const Calculator = require('../../calculator.js');


describe('Test suite for Calculator', () => {
    let calculator;
    beforeEach(() => {
        calculator = new Calculator();
    })
    //positive cases
    describe('Testing divide function for calculator: positive cases', () => {
        test('Should return the result of division of 2 positive arguments', () => {
            expect(calculator.divide(2, 2)).toBe(1);
            expect(calculator.divide(1, 2)).toBe(0.5);
        })
        test('Should return the result of division of float arguments', () => {
            expect(calculator.divide(2.2, 2)).toBe(1.1);
            expect(calculator.divide(3.3, 3.3)).toBe(1);
        })
        test('Should return the result of division of 2 negative arguments', () => {
            expect(calculator.divide(-10, -2)).toBe(5);
        })
        test('Should return the result of division of negative dividend and positive divider',
            () => {
                expect(calculator.divide(-100, 2)).toBe(-50);
            })
        test('Should return the result of division of positive dividend and negative divider',
            () => {
                expect(calculator.divide(100, -2)).toBe(-50);
            })
        test('Should return the result of division if dividend is 0 and divider is negative or positive',
            () => {
                expect(calculator.divide(0, 2)).toBe(0);
                expect(calculator.divide(0, -2)).toBe(0);
            })
    })
    //negative cases
    describe('Testing divide function for calculator: negative cases', () => {
        test.each([
            [[2, 0], 'divider zero'],
            [['Dividend', -2], 'string dividend'],
            [[10, 'Divider'], 'string divider'],
            [[null, -2], 'null dividend'],
            [[1, undefined], 'undefined divider']
        ])('Should fail for invalid arguments (%s)', (args) => {
            const result = calculator.divide(...args);
            expect(result).toThrow(Error);
        });
    })
})