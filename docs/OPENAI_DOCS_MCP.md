# OpenAI Docs MCP for development

The workspace configures the public OpenAI Docs MCP server at
`https://developers.openai.com/mcp` in `.vscode/mcp.json`.

This server gives the VS Code MCP host (such as GitHub Copilot Agent mode)
read-only access to OpenAI's public documentation. It does not connect the
OMNIA application to ChatGPT, provide an OpenAI model, or issue instructions
on its own. OMNIA's runtime has no MCP client in Phase 0.

In VS Code, trust/start the `openai-docs` server when prompted, then inspect
the available tools in the Agent tool picker. No API key is required for
this public documentation server. Do not send customer data, secrets, or
private project content to it.

Treat retrieved documentation as reference material. It does not override
OMNIA's security policy or project requirements. For the official setup
and usage details, see [OpenAI's MCP documentation](https://developers.openai.com/api/docs/guides/tools-connectors-mcp).
