/**
 * Utility functions for mocking command contexts in tests
 */

import type { Client, Message, User, Member, Guild } from "oceanic.js";

/**
 * Creates a mock user for testing
 */
export function createMockUser(overrides: Partial<User> = {}): Partial<User> {
  return {
    id: "123456789012345678",
    username: "TestUser",
    discriminator: "0001",
    avatar: null,
    bot: false,
    tag: "TestUser#0001",
    ...overrides,
  };
}

/**
 * Creates a mock guild for testing
 */
export function createMockGuild(overrides: Partial<Guild> = {}): Partial<Guild> {
  return {
    id: "987654321098765432",
    name: "Test Server",
    ...overrides,
  };
}

/**
 * Creates a mock member for testing
 */
export function createMockMember(
  user?: Partial<User>,
  guild?: Partial<Guild>
): Partial<Member> {
  return {
    id: user?.id ?? "123456789012345678",
    user: user as User,
    guild: guild as Guild,
    nick: null,
    roles: [],
  };
}

/**
 * Creates a mock client (bot) for testing
 */
export function createMockClient(): Partial<Client> {
  return {
    user: createMockUser({
      id: "999999999999999999",
      username: "Gabe",
      bot: true,
      tag: "Gabe#0000",
    }) as User,
  };
}

/**
 * Creates a mock message for testing
 */
export function createMockMessage(
  content: string,
  author?: Partial<User>,
  guild?: Partial<Guild>
): Partial<Message> {
  return {
    id: "111111111111111111",
    content,
    author: author as User,
    guild: guild as Guild,
    channelID: "222222222222222222",
    mentions: {
      users: new Map(),
      members: new Map(),
    },
  };
}

/**
 * Creates a command context for testing
 */
export function createCommandContext(overrides: any = {}) {
  const mockClient = createMockClient();
  const mockAuthor = createMockUser();
  const mockGuild = createMockGuild();

  return {
    client: mockClient,
    author: mockAuthor,
    guild: mockGuild,
    type: "classic",
    args: [],
    options: {},
    locale: "en-US",
    getString: (key: string, params?: any) => {
      // Simple mock - return the key
      return key;
    },
    getOptionUser: (key: string) => null,
    getOptionString: (key: string) => null,
    getOptionBoolean: (key: string) => false,
    getOptionInteger: (key: string) => 0,
    ...overrides,
  };
}
