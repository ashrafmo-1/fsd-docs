import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/docs/code-block";
import { PublishedDocumentationVideo } from "@/components/docs/published-documentation-video";

export const metadata: Metadata = {
  title: "MCP Server",
  description:
    "Serve project inspection over MCP with fsd mcp: a minimal stdio server with exactly two tools, check and explain, for Claude Code, Cursor, VS Code, and Windsurf.",
  alternates: { canonical: "/docs/mcp" },
};

export default function McpServerPage() {
  return (
    <article className="max-w-4xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[1.5px] text-brand-coral">
        Agent Skills
      </p>
      <h1 className="text-4xl font-semibold leading-tight tracking-[-1.5px] text-ink md:text-5xl">
        Let AI clients inspect your project
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-body">
        <code>fsd mcp</code> starts a minimal MCP server over stdio
        (newline-delimited JSON-RPC 2.0) with exactly two tools —{" "}
        <code>check</code> and <code>explain</code> — that reuse the CLI&apos;s
        own inspect and explain helpers. It has no dependencies, no HTTP, and no
        generation: the server only reads the project it is pointed at, and
        never writes files. New in the upcoming 2.9.0 release.
      </p>

      <PublishedDocumentationVideo pageKey="/docs/mcp" />

      <section className="mt-10 space-y-4">
        <h2
          id="usage"
          className="text-2xl font-semibold tracking-[-0.5px] text-ink"
        >
          Usage
        </h2>
        <CodeBlock
          code={`fsd mcp
npx create-fsd-architecture@latest mcp`}
        />
        <p className="text-base leading-relaxed text-body">
          Run it inside an FSD project, or point a client at it (below). The
          server has no flags and prints nothing of its own: it waits for
          JSON-RPC requests on stdin and exits when stdin closes. Stop it with{" "}
          <code>Ctrl+C</code> when running it by hand.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2
          id="tools"
          className="text-2xl font-semibold tracking-[-0.5px] text-ink"
        >
          The two tools
        </h2>
        <p className="text-base leading-relaxed text-body">
          Both tools take one optional argument, <code>projectPath</code> — the
          path to the project root. When it is omitted, the server inspects its
          own working directory, so start it from the project root. Both return
          their result as JSON text.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-hairline">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-surface-soft text-ink">
              <tr>
                <th className="px-4 py-3 font-semibold">Tool</th>
                <th className="px-4 py-3 font-semibold">What it returns</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-hairline align-top">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink">
                  check
                </td>
                <td className="px-4 py-3 text-body">
                  Whether every check passed, the project configuration (or{" "}
                  <code>null</code>), and the per-check results — configuration,{" "}
                  <code>package.json</code>, and layer presence, as{" "}
                  <code>fsd check</code> reports them.
                </td>
              </tr>
              <tr className="border-t border-hairline align-top">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-ink">
                  explain
                </td>
                <td className="px-4 py-3 text-body">
                  The framework, package manager, API client, server state,
                  client state, and forms stack, plus the slice count per layer
                  and the total — as <code>fsd explain</code> reports them.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-base leading-relaxed text-body">
          A raw <code>tools/call</code> request looks like this:
        </p>
        <CodeBlock
          language="json"
          code={`{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "check",
    "arguments": { "projectPath": "/path/to/project" }
  }
}`}
        />
        <p className="text-base leading-relaxed text-body">
          Besides <code>tools/list</code> and <code>tools/call</code>, the
          server answers <code>initialize</code> and <code>ping</code>. Unknown
          tools and methods are rejected with a JSON-RPC error; there are no
          edit, run, or generate tools.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2
          id="connect"
          className="text-2xl font-semibold tracking-[-0.5px] text-ink"
        >
          Connect your client
        </h2>
        <p className="text-base leading-relaxed text-body">
          Any MCP client that can start a local stdio server works.{" "}
          <code>fsd</code> must be on your <code>PATH</code> — install the CLI
          globally with <code>npm install -g create-fsd-architecture</code>. If
          it is not installed globally, use <code>npx</code> as the command with
          args{" "}
          <code>
            [&quot;create-fsd-architecture@latest&quot;, &quot;mcp&quot;]
          </code>{" "}
          instead.
        </p>

        <h3 className="text-xl font-semibold tracking-[-0.5px] text-ink">
          Claude Code
        </h3>
        <CodeBlock code="claude mcp add fsd-cli -- fsd mcp" />
        <p className="text-base leading-relaxed text-body">
          Check the connection with <code>claude mcp list</code>, or{" "}
          <code>/mcp</code> inside Claude Code. To share the server with a
          project instead, add it to the project&apos;s <code>.mcp.json</code>:
        </p>
        <CodeBlock
          language="json"
          code={`{
  "mcpServers": {
    "fsd-cli": {
      "command": "fsd",
      "args": ["mcp"]
    }
  }
}`}
        />

        <h3 className="text-xl font-semibold tracking-[-0.5px] text-ink">
          Claude Desktop
        </h3>
        <p className="text-base leading-relaxed text-body">
          Open Settings, then Developer, then Edit Config, and add the server to
          the <code>mcpServers</code> object of{" "}
          <code>claude_desktop_config.json</code>:
        </p>
        <CodeBlock
          language="json"
          code={`{
  "mcpServers": {
    "fsd-cli": {
      "command": "fsd",
      "args": ["mcp"]
    }
  }
}`}
        />
        <p className="text-base leading-relaxed text-body">
          Restart Claude Desktop after editing the file.
        </p>

        <h3 className="text-xl font-semibold tracking-[-0.5px] text-ink">
          Cursor
        </h3>
        <p className="text-base leading-relaxed text-body">
          Open Settings, then Tools &amp; Integrations, then New MCP Server — or
          add the server to <code>.cursor/mcp.json</code> in a project, or{" "}
          <code>~/.cursor/mcp.json</code> for every project:
        </p>
        <CodeBlock
          language="json"
          code={`{
  "mcpServers": {
    "fsd-cli": {
      "command": "fsd",
      "args": ["mcp"]
    }
  }
}`}
        />

        <h3 className="text-xl font-semibold tracking-[-0.5px] text-ink">
          VS Code
        </h3>
        <p className="text-base leading-relaxed text-body">
          Add the server to <code>.vscode/mcp.json</code> in the workspace (or
          to <code>mcp.json</code> in your user profile). VS Code uses a
          top-level <code>servers</code> object with a <code>type</code> per
          server:
        </p>
        <CodeBlock
          language="json"
          code={`{
  "servers": {
    "fsd-cli": {
      "type": "stdio",
      "command": "fsd",
      "args": ["mcp"]
    }
  }
}`}
        />

        <h3 className="text-xl font-semibold tracking-[-0.5px] text-ink">
          Windsurf
        </h3>
        <p className="text-base leading-relaxed text-body">
          Add the server to <code>~/.codeium/windsurf/mcp_config.json</code>:
        </p>
        <CodeBlock
          language="json"
          code={`{
  "mcpServers": {
    "fsd-cli": {
      "command": "fsd",
      "args": ["mcp"]
    }
  }
}`}
        />
      </section>

      <section className="mt-10 space-y-4">
        <h2
          id="chatgpt"
          className="text-2xl font-semibold tracking-[-0.5px] text-ink"
        >
          ChatGPT is not supported
        </h2>
        <p className="text-base leading-relaxed text-body">
          ChatGPT accepts MCP only through a public HTTPS endpoint (developer
          mode connectors). This server is local stdio only — it never listens
          on a port — so it cannot be added to ChatGPT.
        </p>
      </section>

      <section className="mt-10 space-y-4">
        <h2
          id="limits"
          className="text-2xl font-semibold tracking-[-0.5px] text-ink"
        >
          Limits
        </h2>
        <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed text-body">
          <li>
            Read-only: the server inspects a project and reports what it finds.
            It cannot create, edit, or generate files, and it cannot run
            commands in your project.
          </li>
          <li>
            Two tools only — <code>check</code> and <code>explain</code>. There
            is no tool for history, upgrades, generation, or policy.
          </li>
          <li>
            No HTTP transport and no authentication: any local process that can
            start <code>fsd mcp</code> can use it. Keep it on your own machine.
          </li>
          <li>
            The tools inspect the server&apos;s working directory unless the
            client passes <code>projectPath</code>. If your client starts the
            server outside the project, point it at the project root.
          </li>
        </ul>
        <p className="text-base leading-relaxed text-body">
          See the{" "}
          <Link
            href="/docs/cli-reference"
            className="text-brand-coral underline"
          >
            CLI reference
          </Link>{" "}
          for the command summary, and the{" "}
          <Link
            href="/docs/ai-agent-skill"
            className="text-brand-coral underline"
          >
            AI Agent Skill
          </Link>{" "}
          for the agent workflows that build on the same inspect and explain
          data.
        </p>
      </section>
    </article>
  );
}
