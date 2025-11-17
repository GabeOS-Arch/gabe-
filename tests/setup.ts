/**
 * Jest test setup file
 * This runs before all tests to set up the test environment
 */

// Increase test timeout for slower operations (like image processing)
jest.setTimeout(30000);

// Mock environment variables for tests
process.env.NODE_ENV = "test";
process.env.TOKEN = "test-token-12345";
process.env.PREFIX = "&";
process.env.DB = "sqlite";

// Suppress console logs during tests (optional)
global.console = {
  ...console,
  log: jest.fn(), // Mock console.log
  debug: jest.fn(), // Mock console.debug
  info: jest.fn(), // Mock console.info
  warn: jest.fn(), // Mock console.warn
  // Keep error for debugging failed tests
};

export {};
