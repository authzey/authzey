#!/usr/bin/env node
import { Command } from "commander";

const program = new Command();

program
  .name("authzey")
  .description("AI-powered universal authentication orchestration")
  .version("0.0.1");

program
  .command("init")
  .description("Detect stack and scaffold auth interactively")
  .action(async () => {
    const { runInit } = await import("./commands/init.js");
    await runInit();
  });

program
  .command("add <providers...>")
  .description("Add one or more auth providers")
  .action(async (providers: string[]) => {
    const { runAdd } = await import("./commands/add.js");
    await runAdd(providers);
  });

program
  .command("remove <provider>")
  .description("Remove an auth provider")
  .action(async (provider: string) => {
    const { runRemove } = await import("./commands/remove.js");
    await runRemove(provider);
  });

program
  .command("status")
  .description("Show current auth configuration and health")
  .action(async () => {
    const { runStatus } = await import("./commands/status.js");
    await runStatus();
  });

program
  .command("debug")
  .description("AI-powered auth diagnostics")
  .action(async () => {
    const { runDebug } = await import("./commands/debug.js");
    await runDebug();
  });

program.parse();
