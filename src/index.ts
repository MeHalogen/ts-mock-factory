export interface MockConfig {
  stringMock?: string | (() => string);
  numberMock?: number | (() => number);
  booleanMock?: boolean | (() => boolean);
}

/**
 * Parses simple TS interface/type definitions and generates mock JSON structures.
 */
export function generateMockFromType(tsInterface: string, config: MockConfig = {}): Record<string, any> {
  const mock: Record<string, any> = {};
  
  const lines = tsInterface.split(/\r?\n/);
  // Match property declarations like "name: string;" or "age?: number;" or "items: string[]"
  const propRegex = /^\s*([A-Za-z0-9_$]+)\s*\??\s*:\s*([^;{]+);?\s*$/;

  const stringVal = config.stringMock !== undefined ? config.stringMock : "mock-string";
  const numberVal = config.numberMock !== undefined ? config.numberMock : 42;
  const booleanVal = config.booleanMock !== undefined ? config.booleanMock : true;

  const getVal = (val: any) => (typeof val === "function" ? val() : val);

  for (const line of lines) {
    const match = line.match(propRegex);
    if (match) {
      const key = match[1];
      const rawType = match[2].trim().toLowerCase();

      if (rawType.endsWith("[]")) {
        const baseType = rawType.slice(0, -2).trim();
        if (baseType === "string") mock[key] = [getVal(stringVal)];
        else if (baseType === "number") mock[key] = [getVal(numberVal)];
        else if (baseType === "boolean") mock[key] = [getVal(booleanVal)];
        else mock[key] = [];
      } else if (rawType === "string") {
        mock[key] = getVal(stringVal);
      } else if (rawType === "number") {
        mock[key] = getVal(numberVal);
      } else if (rawType === "boolean") {
        mock[key] = getVal(booleanVal);
      } else {
        // Fallback value for unhandled structures
        mock[key] = null;
      }
    }
  }

  return mock;
}
