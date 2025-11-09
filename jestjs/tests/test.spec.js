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