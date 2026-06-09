# @n8n-dev/n8n-nodes-amazonaws-cloudformation

![amazonaws-cloudformation Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-cloudformation.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-cloudformation)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-cloudformation API integrations by hand.**

Every time you connect n8n to amazonaws-cloudformation, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-cloudformation took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-cloudformation
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-cloudformation`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-cloudformation API** → paste your API key
3. Drag the **amazonaws-cloudformation** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

| Resource | Operations |
|----------|------------|
| Default | Get activate type, Post activate type, Get batch describe type configurations, Post batch describe type configurations, Get cancel update stack, Post cancel update stack, Get continue update rollback, Post continue update rollback, Get create change set, Post create change set, Get create stack, Post create stack, Get create stack instances, Post create stack instances, Get create stack set, Post create stack set, Get deactivate type, Post deactivate type, Get delete change set, Post delete change set, Get delete stack, Post delete stack, Get delete stack instances, Post delete stack instances, Get delete stack set, Post delete stack set, Get deregister type, Post deregister type, Get describe account limits, Post describe account limits, Get describe change set, Post describe change set, Get describe change set hooks, Post describe change set hooks, Get describe publisher, Post describe publisher, Get describe stack drift detection status, Post describe stack drift detection status, Get describe stack events, Post describe stack events, Get describe stack instance, Post describe stack instance, Get describe stack resource, Post describe stack resource, Get describe stack resource drifts, Post describe stack resource drifts, Get describe stack resources, Post describe stack resources, Get describe stack set, Post describe stack set, Get describe stack set operation, Post describe stack set operation, Get describe stacks, Post describe stacks, Get describe type, Post describe type, Get describe type registration, Post describe type registration, Get detect stack drift, Post detect stack drift, Get detect stack resource drift, Post detect stack resource drift, Get detect stack set drift, Post detect stack set drift, Get estimate template cost, Post estimate template cost, Get execute change set, Post execute change set, Get get stack policy, Post get stack policy, Get get template, Post get template, Get get template summary, Post get template summary, Get import stacks to stack set, Post import stacks to stack set, Get list change sets, Post list change sets, Get list exports, Post list exports, Get list imports, Post list imports, Get list stack instances, Post list stack instances, Get list stack resources, Post list stack resources, Get list stack set operation results, Post list stack set operation results, Get list stack set operations, Post list stack set operations, Get list stack sets, Post list stack sets, Get list stacks, Post list stacks, Get list type registrations, Post list type registrations, Get list type versions, Post list type versions, Get list types, Post list types, Get publish type, Post publish type, Get record handler progress, Post record handler progress, Get register publisher, Post register publisher, Get register type, Post register type, Get rollback stack, Post rollback stack, Get set stack policy, Post set stack policy, Get set type configuration, Post set type configuration, Get set type default version, Post set type default version, Get signal resource, Post signal resource, Get stop stack set operation, Post stop stack set operation, Get test type, Post test type, Get update stack, Post update stack, Get update stack instances, Post update stack instances, Get update stack set, Post update stack set, Get update termination protection, Post update termination protection, Get validate template, Post validate template |

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-cloudformation docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-cloudformation OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-cloudformation** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-cloudformation API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
