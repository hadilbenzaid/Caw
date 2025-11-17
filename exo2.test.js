// exo2.test.js - Test file for Exercise 2 functions

const { first, last, chunk } = require('./exo2');

// ==========================================
// Tests for first() function
// ==========================================
describe('first() function tests', () => {
    
    test('should return first n elements of array', () => {
        expect(first([1, 2, 3, 4, 5], 3)).toEqual([1, 2, 3]);
    });
    
    test('should return first element when n is not provided', () => {
        expect(first([1, 2, 3, 4, 5])).toBe(1);
    });
    
    test('should return empty array when array is null', () => {
        expect(first(null, 3)).toEqual([]);
    });
    
    test('should return empty array when n is 0', () => {
        expect(first([1, 2, 3], 0)).toEqual([]);
    });
    
    test('should return empty array when n is negative', () => {
        expect(first([1, 2, 3], -2)).toEqual([]);
    });
    
    test('should return entire array when n is greater than array length', () => {
        expect(first([1, 2, 3], 10)).toEqual([1, 2, 3]);
    });
    
    test('should return first element of string array', () => {
        expect(first(['a', 'b', 'c'])).toBe('a');
    });
});

// ==========================================
// Tests for last() function
// ==========================================
describe('last() function tests', () => {
    
    test('should return last n elements of array', () => {
        expect(last([1, 2, 3, 4, 5], 3)).toEqual([3, 4, 5]);
    });
    
    test('should return last element when n is not provided', () => {
        expect(last([1, 2, 3, 4, 5])).toBe(5);
    });
    
    test('should return empty array when array is null', () => {
        expect(last(null, 3)).toEqual([]);
    });
    
    test('should return entire array when n is greater than array length', () => {
        expect(last([1, 2, 3], 10)).toEqual([1, 2, 3]);
    });
    
    test('should return last element of string array', () => {
        expect(last(['a', 'b', 'c'])).toBe('c');
    });
    
    test('should return empty array when n is 0', () => {
        expect(last([1, 2, 3], 0)).toEqual([]);
    });
    
    test('should handle single element array', () => {
        expect(last([42])).toBe(42);
        expect(last([42], 1)).toEqual([42]);
    });
});

// ==========================================
// Tests for chunk() function
// ==========================================
describe('chunk() function tests', () => {
    
    test('should divide array into chunks of size 2', () => {
        expect(chunk([1, 2, 3, 4, 5, 6], 2)).toEqual([[1, 2], [3, 4], [5, 6]]);
    });
    
    test('should divide array into chunks of size 3', () => {
        expect(chunk([1, 2, 3, 4, 5, 6, 7, 8, 9], 3)).toEqual([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
    });
    
    test('should handle array not evenly divisible by chunk size', () => {
        expect(chunk([1, 2, 3, 4, 5], 2)).toEqual([[1, 2], [3, 4], [5]]);
    });
    
    test('should return array of single chunk when size is larger than array', () => {
        expect(chunk([1, 2, 3], 10)).toEqual([[1, 2, 3]]);
    });
    
    test('should handle chunk size of 1', () => {
        expect(chunk([1, 2, 3], 1)).toEqual([[1], [2], [3]]);
    });
    
    test('should handle empty array', () => {
        expect(chunk([], 2)).toEqual([]);
    });
    
    test('should work with string arrays', () => {
        expect(chunk(['a', 'b', 'c', 'd'], 2)).toEqual([['a', 'b'], ['c', 'd']]);
    });
    
    test('should divide array of 10 elements into chunks of 4', () => {
        expect(chunk([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 4))
            .toEqual([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10]]);
    });
});

// ==========================================
// Tests for String concatenation (Question 3)
// ==========================================
describe('Array toString and join methods tests', () => {
    
    const myColor = ["Red", "Green", "White", "Black"];
    
    test('toString() should convert array to comma-separated string', () => {
        expect(myColor.toString()).toBe("Red,Green,White,Black");
    });
    
    test('join() should convert array to comma-separated string', () => {
        expect(myColor.join()).toBe("Red,Green,White,Black");
    });
    
    test('join("") should concatenate without separator', () => {
        expect(myColor.join('')).toBe("RedGreenWhiteBlack");
    });
    
    test('join(" ") should concatenate with space separator', () => {
        expect(myColor.join(' ')).toBe("Red Green White Black");
    });
    
    test('join("-") should concatenate with dash separator', () => {
        expect(myColor.join('-')).toBe("Red-Green-White-Black");
    });
});