---
theme: ./theme
title: Tips and Tricks for Productionising MCP Servers
info: |
  ## Tips and Tricks for Productionising MCP Servers
  
  A practical guide to building production-ready MCP servers
class: text-center
highlighter: shiki
drawings:
  enabled: false
transition: slide-left
mdc: true
layout: cover
---

# Tips and Tricks for Productionising MCP Servers

<div class="flex flex-col items-center">
  <h5>A practical guide to taking your MCP servers from development to production</h5>
</div>

---

# About Me

<div class="flex flex-col items-center justify-center h-full gap-8">

<div class="text-left max-w-2xl space-y-6">

<div class="text-2xl font-semibold mb-8">Thomas Ankcorn</div>

<div class="space-y-4">

<div v-click class="info-box info-box-blue">
Senior Software Engineer on the Workers Observability Team
</div>

<div v-click class="info-box info-box-orange">
Building the logs and tracing product so everyone can dive deep on their Workers performance
</div>

<div v-click class="info-box info-box-purple">
Built the Workers Observability MCP server
</div>

</div>

</div>

</div>

---
layout: section
---

# Planning Phase

Start with the end in mind

---

# Tip 1: Start with the User Journey

Define clear outcomes and success criteria before writing a single line of code

<div class="mt-8 space-y-6">

<div class="cf-card">

### Ask yourself:
- **What problem are you solving?**
- **What does success look like?**
- **Who are your users and what do they expect?**

</div>

<div v-click class="cf-card" style="border-color: #FF500A">

### Our User Journey:
1. **Run a query** - List events matching criteria
2. **Explore the data** - Narrow down keys and values
3. **Refine the query** - Run another query with better filters

</div>

</div>

---

# Tip 2: Design for Your Deployment Context

Chat vs Agent? Your architecture decisions depend on where users will actually run your MCP server

<div class="grid grid-cols-2 gap-8 mt-8">

<div class="cf-card">

### Chat Context
- **Conversational** - Natural language tool names
- **Interactive** - Can ask for clarification
- **Flexible** - Lenient with inputs
- **Rich responses** - Formatting and examples
- **Fewer, richer tools** - Complex multi-parameter tools

</div>

<div class="cf-card">

### Agent Context
- **Autonomous** - Comprehensive, unambiguous descriptions
- **Robust** - Strong input validation
- **Idempotent** - Safely retryable operations
- **Clear errors** - Structured, actionable error messages
- **Atomic operations** - Discrete, composable tools
- **Stateless** - Or clearly document state dependencies

</div>

</div>

<div v-click class="mt-6 text-center">

💡 **Design your tools differently for each context!**

</div>

---
layout: section
---

# Development Phase

Write code that works with LLMs, not against them

---

# Tip 3: Write Tool Descriptions Like the LLM is a Literal Genie

LLMs pattern match and will confidently hallucinate if your descriptions are vague

<div class="mt-8">

<div class="grid grid-cols-2 gap-8">

<div>

### ❌ Bad
```json
{
  "name": "search",
  "description": "Search for stuff"
}
```

**Too vague!** What stuff? How? What format?

</div>

<div>

### ✅ Good
```
Query the Workers Observability API to 
analyze logs and metrics from your 
Cloudflare Workers.

Core Capabilities:
1. List Events - Browse individual logs
2. Calculate Metrics - Compute statistics
3. Find Invocations - Locate requests

Filtering Best Practices:
- Use observability_keys/values first
- Common fields: $metadata.service, 
  $metadata.trigger, $metadata.message

Troubleshooting:
- No results? Broaden time range
- Invalid fields? Use observability_keys
```

</div>

</div>

</div>

<div v-click class="mt-8 cf-card" style="border-color: #FF500A">

🎯 **Remember:** "Assume" makes an ass out of you and me—and your users.

</div>

---

# Tip 4: Keep It Lean—Every Tool Costs Tokens

Minimize your context footprint. Don't include unnecessary tools.

<div class="mt-8">

<div class="cf-card">

### The Problem

- Too many tools waste tokens
- Worse: they actively confuse the LLM
- LLM performance degrades with choice overload

</div>

<div v-click class="mt-6 grid grid-cols-2 gap-8">

<div class="cf-card">

### ❌ Don't Do This
- 20+ generic tools
- Tools for edge cases
- "Just in case" tools
- Redundant functionality

</div>

<div class="cf-card" style="border-color: #FF500A">

### ✅ Do This Instead
- 5-10 focused tools
- Cover core use cases
- Combine related operations
- Remove unused tools

</div>

</div>

</div>

---

# Tip 5: Optimize Your Response Format

JSON is verbose. TSV uses 50% fewer tokens and the LLM handles it just as well.

<div class="mt-8 grid grid-cols-2 gap-8">

<div>

### JSON (verbose)
```json
[
  {
    "id": 1,
    "name": "Product A",
    "price": 29.99,
    "stock": 100
  },
  {
    "id": 2,
    "name": "Product B", 
    "price": 49.99,
    "stock": 50
  }
]
```

**~150 tokens**

</div>

<div>

### TSV (compact)
```
id	name	price	stock
1	Product A	29.99	100
2	Product B	49.99	50
```

**~75 tokens** ✨

</div>

</div>

<div v-click class="mt-8 text-center">

💰 **Your token budget will thank you!**

</div>

---
layout: section
---

# Production Phase

Make it reliable, observable, and fast

---

# Tip 6: Deploy to Cloudflare Workers

Run your MCP servers at the edge, close to your users

<div class="mt-8">

<div class="cf-card">

### Why Cloudflare Workers?

- ⚡ **Sub-50ms latency** - Deploy to 330+ cities worldwide
- 🔒 **Secure by default** - Built-in DDoS protection
- 💰 **Pay per request** - No idle costs
- 🚀 **Zero cold starts** - V8 isolates start instantly
- 🌍 **Global scale** - Handle millions of requests

</div>

<div v-click class="mt-6">

**Learn more:** [developers.cloudflare.com/agents/guides/remote-mcp-server](https://developers.cloudflare.com/agents/guides/remote-mcp-server/)

</div>

</div>

---

# Tip 7: Instrument Everything

Monitoring isn't optional. You can't fix what you can't see.

<div class="mt-8">

<div class="grid grid-cols-3 gap-6">

<div class="cf-card">

### Track Metrics
- Request counts
- Response times
- Error rates
- Token usage

</div>

<div class="cf-card">

### Capture Errors
- Stack traces
- Context data
- User actions
- System state

</div>

<div class="cf-card">

### Measure Usage
- Popular tools
- Success rates
- User patterns
- Performance bottlenecks

</div>

</div>

</div>

<div v-click class="mt-8 cf-card" style="border-color: #FF500A">

**Use Workers Observability** for comprehensive logs, traces, and metrics for your Cloudflare Workers

</div>

---
layout: section
---

# Demo Time

Let's see these tips in action

---
layout: section
---

# Questions?

Let's chat about MCP servers

---
layout: cover
---

# Thank You

<div class="mt-8">

<h5>Ready to build production-ready MCP servers?</h5>

<div class="mt-8 space-y-4">

**Resources:**
- MCP Documentation: [modelcontextprotocol.io](https://modelcontextprotocol.io)
- Cloudflare Workers: [workers.cloudflare.com](https://workers.cloudflare.com)
- MCP Tips: [mcp-tips.thomasankcorn.workers.dev](https://mcp-tips.thomasankcorn.workers.dev/)
- GitHub: [github.com/Ankcorn/mcp-tips](https://github.com/Ankcorn/mcp-tips)
- Connect with me: tankcorn@cloudflare.com

</div>

</div>
