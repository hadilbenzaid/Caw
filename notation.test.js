// notation.test.js
const mean = require('./notation');

describe('mean function tests', () => {
    
    test('should calculate mean of positive numbers', () => {
        expect(mean([10, 20, 30])).toBe(20);
    });
    
    test('should calculate mean of scores from Lab3 example 1', () => {
        const scores1 = [15, 18, 12, 16, 14];
        expect(mean(scores1)).toBe(15);
    });
    
    test('should calculate mean of scores from Lab3 example 2', () => {
        const scores2 = [10, 20, 15, 17, 13, 19];
        expect(mean(scores2)).toBeCloseTo(15.666, 2);
    });
    
    test('should return 0 for empty array', () => {
        expect(mean([])).toBe(0);
    });
    
    test('should return 0 for null input', () => {
        expect(mean(null)).toBe(0);
    });
    
    test('should return 0 for undefined input', () => {
        expect(mean(undefined)).toBe(0);
    });
    
    test('should handle single number', () => {
        expect(mean([42])).toBe(42);
    });
    
    test('should handle negative numbers', () => {
        expect(mean([-10, -20, -30])).toBe(-20);
    });
    
    test('should handle mixed positive and negative numbers', () => {
        expect(mean([10, -10, 20, -20])).toBe(0);
    });
    
    test('should handle decimal numbers', () => {
        expect(mean([1.5, 2.5, 3.5])).toBeCloseTo(2.5, 1);
    });
});