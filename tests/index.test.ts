import { describe, it, expect } from "vitest";
import { generateMockFromType } from "../src/index.js";

describe("generateMockFromType", () => {
  it("should generate mock values based on types", () => {
    const tsInterface = `
      interface User {
        name: string;
        age?: number;
        isActive: boolean;
        tags: string[];
      }
    `;

    const mock = generateMockFromType(tsInterface);
    
    expect(mock.name).toBe("mock-string");
    expect(mock.age).toBe(42);
    expect(mock.isActive).toBe(true);
    expect(mock.tags).toEqual(["mock-string"]);
  });

  it("should support custom config", () => {
    const tsInterface = `
      interface User {
        name: string;
      }
    `;
    const mock = generateMockFromType(tsInterface, {
      stringMock: "hello"
    });
    expect(mock.name).toBe("hello");
  });
});
