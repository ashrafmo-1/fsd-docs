import { ArrowUpRight, FileText, SearchCheck } from "lucide-react";
import Link from "next/link";

export function McpServer() {
  return (
    <section className="explore-section" aria-labelledby="mcp-heading">
      <div className="explore-heading">
        <p className="section-kicker">03 / AI-READY</p>
        <h2 id="mcp-heading">
          Your project, inspectable
          <br />
          <span>by any AI tool.</span>
        </h2>
        <p>
          <code>fsd mcp</code> starts a minimal MCP server over stdio with
          exactly two tools — <code>check</code> and <code>explain</code>. No
          dependencies, no HTTP. New in the upcoming 2.9.0 release.
        </p>
      </div>
      <div className="explore-grid">
        <Link href="/docs/mcp" className="explore-card">
          <div className="explore-card-top">
            <SearchCheck size={26} strokeWidth={1.5} />
            <span>01 / CHECK</span>
            <ArrowUpRight size={24} />
          </div>
          <h3>
            Is your project
            <br />
            healthy?
          </h3>
          <p>
            Inspect configuration, package.json, and layer presence — the same
            report as <code>fsd check</code>.
          </p>
          <span className="explore-card-link">
            Read the MCP server guide <ArrowUpRight size={16} />
          </span>
        </Link>
        <Link href="/docs/mcp" className="explore-card">
          <div className="explore-card-top">
            <FileText size={26} strokeWidth={1.5} />
            <span>02 / EXPLAIN</span>
            <ArrowUpRight size={24} />
          </div>
          <h3>
            What is this
            <br />
            project?
          </h3>
          <p>
            Framework, stack, and slice counts per layer — the same summary as{" "}
            <code>fsd explain</code>.
          </p>
          <span className="explore-card-link">
            Read the MCP server guide <ArrowUpRight size={16} />
          </span>
        </Link>
      </div>
    </section>
  );
}
