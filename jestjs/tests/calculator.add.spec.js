const Calculator = require('../../calculator.js');


describe('Test suite for Calculator', () => {
    let calculator;
    beforeEach(() => {
        calculator = new Calculator();
    })
    //positive cases
    describe('Testing add function for calculator: positive cases', () => {
        test('Should return the sum of several positive arguments', () => {
            expect(calculator.add(1, 2, 3)).toBe(6);
        })
        test('Should return the sum of several negative arguments', () => {
            expect(calculator.add(-2, -2, -2)).toBe(-6);
        })
    })
    //negative cases
    describe('Testing add function for calculator: negative cases', () => {
        test.each([
            [[1, 2, 'Hello'], 'string'],
            [[1, 2, null], 'null'],
            [[1, 2, undefined], 'undefined']
        ])('Should fail when one argument is %s', (args) => {
            const result = calculator.add(...args);
            expect(result).toThrow(Error);
        });
    })
})