#!/usr/bin/env node

const args = process.argv.slice(2);

if (args[0] === "create") {
    console.log(`Creating app: ${args[1]}`);
} else if (args[0] === "add") {
    console.log(`Adding feature: ${args[1]}`);
} else {
    console.log("Usage:");
    console.log("  create <app-name>");
    console.log("  add <feature>");
}