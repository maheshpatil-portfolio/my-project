// Minimal client for the "Job Hunt Assistant for Mahesh" Managed Agent.
// Usage:  npm start -- "Check if this job fits me: <paste job text or link>"
import Anthropic from "@anthropic-ai/sdk";

const AGENT_ID = "agent_01EqtLy5xW4bJLrQPDU4ptth";
const ENVIRONMENT_ID = "env_015iC1dNRXBPscpBNmcnbxM6";

// Credentials: `ant auth login`, or set ANTHROPIC_API_KEY. Never hardcode a key.
const client = new Anthropic();

async function main(): Promise<void> {
  const text = process.argv.slice(2).join(" ").trim();
  if (!text) {
    console.error('Usage: npm start -- "your message to the agent"');
    process.exit(1);
  }

  const session = await client.beta.sessions.create({
    agent: AGENT_ID,
    environment_id: ENVIRONMENT_ID,
    title: "Job Hunter (CLI)",
  });
  console.error(`Session ${session.id}`);
  console.error(`Trace: https://platform.claude.com/workspaces/default/sessions/${session.id}\n`);

  // Stream-first: open the stream before sending, so no early events are missed.
  const stream = await client.beta.sessions.events.stream(session.id);

  await client.beta.sessions.events.send(session.id, {
    events: [{ type: "user.message", content: [{ type: "text", text }] }],
  });

  for await (const event of stream) {
    switch (event.type) {
      case "agent.message":
        for (const block of event.content) {
          if (block.type === "text") process.stdout.write(block.text);
        }
        break;

      case "agent.tool_use":
      case "agent.mcp_tool_use":
        // A call paused for approval. This CLI runs unattended, so deny it.
        if (event.evaluated_permission === "ask") {
          await client.beta.sessions.events.send(session.id, {
            events: [{
              type: "user.tool_confirmation",
              tool_use_id: event.id,
              result: "deny",
              deny_message: "Unattended CLI run: tool calls that need approval are denied.",
            }],
          });
        }
        break;

      case "session.status_idle":
        // requires_action = waiting on us (handled above); keep streaming.
        if (event.stop_reason.type === "requires_action") break;
        console.error(`\n\n--- Done (${event.stop_reason.type}) ---`);
        if (event.stop_reason.type === "retries_exhausted") process.exitCode = 1;
        return;

      case "session.status_terminated":
        console.error("\n\n--- Session terminated ---");
        process.exitCode = 1;
        return;
    }
  }
}

main().catch((err: unknown) => {
  // Most specific first. APIConnectionError is a subclass of APIError.
  if (err instanceof Anthropic.AuthenticationError) {
    console.error("\nNot signed in: run `ant auth login` or set ANTHROPIC_API_KEY.");
  } else if (err instanceof Anthropic.NotFoundError) {
    console.error("\nAgent or environment not found: check AGENT_ID / ENVIRONMENT_ID and the workspace.");
  } else if (err instanceof Anthropic.RateLimitError) {
    console.error("\nRate limited: wait a minute and try again.");
  } else if (err instanceof Anthropic.APIConnectionError) {
    console.error(`\nNetwork error: ${err.message}`);
  } else if (err instanceof Anthropic.APIError) {
    console.error(`\nAPI error (${err.status ?? "stream"}${err.type ? `, ${err.type}` : ""}): ${err.message}`);
  } else {
    console.error("\nUnexpected error:", err);
  }
  process.exit(1);
});
