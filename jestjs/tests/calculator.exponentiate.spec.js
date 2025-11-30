const Calculator = require('../../calculator.js');


describe('Test suite for Calculator', () => {
    let calculator;
    beforeEach(() => {
        calculator = new Calculator();
    })
//positive cases
    describe('Testing exponentiation function for calculator: positive cases', () => {
        test('Should return the result of exponentiation of a positive argument', () => {
            expect(calculator.exponentiation(10)).toBe(100);
            expect(calculator.exponentiation(0.5)).toBe(0.25);
        })
        test('Should return the result of exponentiation of a negative argument', () => {
            expect(calculator.exponentiation(-100)).toBe(10000);

        })
        test('Should return the result of exponentiation for argument = 0', () => {
            expect(calculator.exponentiation(0)).toBe(0);

        })
    })
    describe('Testing exponentiation function for calculator: negative cases', () => {
        test.each([
            ['10', 'string'],
            [null, 'null'],
            [undefined, 'undefined']
        ])('Should fail for invalid argument (%s)', (arg) => {
            const result = calculator.exponentiation(arg);
            expect(result).toThrow(Error);
        });
    })
})