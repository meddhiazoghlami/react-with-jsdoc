/**
 * Adds two numbers together.
 *
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} Sum of a and b
 * @example
 * sum(2, 3); // returns 5
 */
export function sum(a, b) {
    return a + b;
  }
  
  /**
   * Returns a greeting message with the provided name.
   *
   * @param {string} name - Name to greet
   * @returns {string} Greeting message
   * @example
   * sayName('Alice'); // returns "Hello, Alice!"
   */
  export function sayName(name) {
    return `Hello, ${name}!`;
  }

  /**
 * Greets a user.
 * @param {string} name - Name of the person.
 * @param {string} [greeting='Hello'] - Optional greeting word.
 * @returns {string} Greeting message.
 */
export function greet(name, greeting = 'Hello') {
  return `${greeting}, ${name}!`;
}

/**
 * @typedef {Object} User
 * @property {number} id - Unique identifier.
 * @property {string} name - Full name.
 * @property {boolean} isActive - Whether the user is active.
 */

/** @type {User} */
export const exampleUser = {
  id: 1,
  name: 'Alice',
  isActive: true
};

/**
 * Represents a Rectangle.
 */
export class Rectangle {
  /**
   * Create a rectangle.
   * @param {number} width - The width of the rectangle.
   * @param {number} height - The height of the rectangle.
   */
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  /**
   * Calculates the area of the rectangle.
   * @returns {number} The area.
   */
  getArea() {
    return this.width * this.height;
  }
}

/**
 * Creates a point in 2D space.
 * @param {number} x - X coordinate.
 * @param {number} y - Y coordinate.
 * @returns {{x: number, y: number}} The point object.
 */
export function createPoint(x, y) {
  return { x, y };
}

/**
 * Creates an adder function for a fixed value.
 * @param {number} fixedValue - Value to add.
 * @returns {(num: number) => number} A function that adds the fixed value to a number.
 */
export function makeAdder(fixedValue) {
  return function (num) {
    return num + fixedValue;
  };
}

/**
 * @type {string[]}
 */
export const fruits = ['apple', 'banana', 'cherry'];

/**
 * @readonly
 * @enum {string}
 */
export const Colors = {
  RED: 'red',
  GREEN: 'green',
  BLUE: 'blue'
};

/**
 * Executes a function after a delay.
 * @param {() => void} callback - Function to run.
 * @param {number} ms - Delay in milliseconds.
 */
export function delay(callback, ms) {
  setTimeout(callback, ms);
}
  