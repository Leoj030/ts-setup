import { getHello } from '../src/getHello.js';

describe('Function Test', () => {
    it('should return "Hello World"', () => {
        const result = getHello();
        expect(result).toBe('Hello World');
    });
});
