# Gabe Testing Guide

This directory contains tests for Gabe's commands and core functionality.

## Setup

1. Install Jest and testing dependencies:
```bash
pnpm add -D jest @jest/globals ts-jest @types/jest
```

2. Run tests:
```bash
pnpm test
```

3. Run tests with coverage:
```bash
pnpm test --coverage
```

4. Run tests in watch mode (for development):
```bash
pnpm test --watch
```

## Test Structure

```
tests/
├── setup.ts              # Global test setup
├── utils/
│   └── commandMock.ts    # Utilities for mocking command contexts
├── commands/
│   ├── fun/              # Tests for fun commands
│   ├── image-editing/    # Tests for image commands
│   ├── general/          # Tests for general commands
│   └── moderation/       # Tests for moderation commands
└── utils/                # Tests for utility functions
```

## Writing Tests

### Basic Command Test

```typescript
import { describe, it, expect, beforeEach } from "@jest/globals";
import { createCommandContext } from "../../utils/commandMock";
import MyCommand from "../../../commands/fun/mycommand.js";

describe("MyCommand", () => {
  let command;
  let context;

  beforeEach(() => {
    context = createCommandContext();
    command = new MyCommand(context);
  });

  it("should return expected output", async () => {
    const result = await command.run();
    expect(result).toContain("expected text");
  });
});
```

### Testing with Mock Users

```typescript
import { createMockUser } from "../../utils/commandMock";

it("should work with different users", async () => {
  const targetUser = createMockUser({ id: "123", username: "TestUser" });
  context.getOptionUser = () => targetUser;

  const command = new MyCommand(context);
  const result = await command.run();

  expect(result).toContain("TestUser");
});
```

### Testing Randomness

For commands with random outcomes, mock `Math.random()`:

```typescript
it("should handle rare outcome", async () => {
  const originalRandom = Math.random;
  Math.random = jest.fn(() => 0.001); // Force rare outcome

  const result = await command.run();
  expect(result).toContain("LEGENDARY");

  Math.random = originalRandom; // Restore
});
```

### Testing Database Commands

```typescript
it("should interact with database", async () => {
  const mockDatabase = {
    run: jest.fn().mockResolvedValue({ rows: [] }),
  };

  context.database = mockDatabase;
  const command = new MyCommand(context);
  await command.run();

  expect(mockDatabase.run).toHaveBeenCalledWith(
    expect.stringContaining("SELECT"),
    expect.any(Array)
  );
});
```

## Coverage Goals

- **Overall Coverage**: 80%+
- **Critical Commands**: 90%+
- **Utility Functions**: 95%+

## Running Specific Tests

```bash
# Run tests for a specific command
pnpm test coinflip

# Run tests in a specific directory
pnpm test tests/commands/fun

# Run a specific test file
pnpm test tests/commands/fun/ratio.test.ts
```

## Best Practices

1. **Test user-facing behavior**, not implementation details
2. **Mock external dependencies** (APIs, databases, Discord client)
3. **Use descriptive test names** that explain what's being tested
4. **Test edge cases** (empty inputs, invalid users, etc.)
5. **Keep tests fast** - mock slow operations
6. **One assertion per test** when possible
7. **Use beforeEach** for common setup

## Continuous Integration

Tests run automatically on:
- Every pull request
- Every push to main
- Before deployment

CI will fail if:
- Any test fails
- Coverage drops below 70%
- Linting errors exist

## Debugging Failed Tests

```bash
# Run with verbose output
pnpm test --verbose

# Run a single test
pnpm test -t "should return heads"

# Debug with Node inspector
node --inspect-brk node_modules/.bin/jest --runInBand
```

## Adding Tests for New Commands

When creating a new command:

1. Create a test file in the appropriate directory
2. Test all user inputs (slash command options, classic args, mentions)
3. Test error cases (invalid inputs, missing permissions)
4. Test response formatting
5. Test any database interactions
6. Aim for 80%+ coverage of the new code

## Example Test Checklist

For each command, test:
- ✅ Default behavior (no arguments)
- ✅ With valid arguments
- ✅ With invalid arguments
- ✅ Error handling
- ✅ Permission checks (if applicable)
- ✅ Database interactions (if applicable)
- ✅ Response formatting
- ✅ Edge cases and rare outcomes
- ✅ Self-targeting (for user-targeted commands)
- ✅ Bot targeting (should usually be rejected)

---

*Keep it tested, keep it chill* 🧪
