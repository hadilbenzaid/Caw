const exf = require('./echo');

describe('exf function tests', () => {
    
    let consoleOutput = [];
    const originalLog = console.log;
    
    beforeEach(() => {
        consoleOutput = [];
        console.log = (output) => consoleOutput.push(output);
    });
    
    afterEach(() => {
        console.log = originalLog;
    });
    
    test('should print string 5 times', () => {
        exf("echo", 5);
        expect(consoleOutput.length).toBe(5);
        expect(consoleOutput[0]).toBe("echo");
        expect(consoleOutput[4]).toBe("echo");
    });
    
    test('should print string 10 times', () => {
        exf("JS from server", 10);
        expect(consoleOutput.length).toBe(10);
        expect(consoleOutput[0]).toBe("JS from server");
        expect(consoleOutput[9]).toBe("JS from server");
    });
    
    test('should print string 1 time', () => {
        exf("test", 1);
        expect(consoleOutput.length).toBe(1);
        expect(consoleOutput[0]).toBe("test");
    });
    
    test('should print nothing when n is 0', () => {
        exf("test", 0);
        expect(consoleOutput.length).toBe(0);
    });
    
    test('should handle empty string', () => {
        exf("", 3);
        expect(consoleOutput.length).toBe(3);
        expect(consoleOutput[0]).toBe("");
    });
});