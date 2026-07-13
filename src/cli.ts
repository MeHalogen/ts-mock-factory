#!/usr/bin/env node

import { generateMockFromType } from "./index.js";
import { readFile } from "node:fs/promises";

async function main() {
  const args = process.argv.slice(2);

  if (args.includes("-h") || args.includes("--help") || args.length === 0) {
    console.log(`
Usage: ts-mock-factory <typescript-file>

Options:
  -h, --help            Show help info
`);
    process.exit(0);
  }

  const filePath = args[0];

  try {
    const content = await readFile(filePath, "utf8");
    const mock = generateMockFromType(content);
    
    process.stdout.write(JSON.stringify(mock, null, 2) + "\n");
  } catch (err: any) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }
}

main();
