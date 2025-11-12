import { sum, greet } from './index';

describe('sum', () => {
  it('adds two numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });
});

describe('greet', () => {
  it('greets a name', () => {
    expect(greet('World')).toBe('Hello, World!');
  });
});


