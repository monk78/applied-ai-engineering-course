# Course roadmap

<!-- Written by `npm run course docs` from src/course/roadmap.ts. Do not edit. -->

**Applied AI Engineering & Forward Deployed Engineering: From Beginner to Production Engineer**

10 phases, 93 episodes. The running project is an AI Research Assistant built with Python, FastAPI, PostgreSQL, pgvector, LLM APIs and LangGraph.

## Phase 1: Python Foundations

Read, write, organise and test Python with confidence.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p01e01 | How Python runs your code | Write a script, run it, and explain what the interpreter does with it. | terminal, interpreter, bytecode, variables, strings, numbers, print, if statements, indentation, REPL | A script that estimates how long a paper takes to read. |
| p01e02 | Values, types and text | Choose the right basic type and format readable output. | dynamic typing, type conversion, None, f-strings, string methods, truthiness | Clean up messy paper titles and author names. |
| p01e03 | Lists, tuples, dictionaries and sets | Pick a collection for a job and loop over it. | lists, tuples, dictionaries, sets, for loops, slicing, mutability | Hold a small library of papers in memory. |
| p01e04 | Functions | Break a program into functions with clear inputs and outputs. | functions, arguments, return values, default arguments, scope, docstrings | Turn the reading-time script into reusable functions. |
| p01e05 | Comprehensions, iterators and generators | Transform data concisely and stream it without loading it all. | comprehensions, iterators, generators | Filter papers and stream a long text piece by piece. |
| p01e06 | Modules, packages and the standard library | Split code across files and import it. | modules, imports, packages, standard library, __main__ guard | Give the assistant a real package layout. |
| p01e07 | Environments and dependencies with uv | Create an isolated project and lock its dependencies. | third-party packages, PyPI, virtual environments, uv, pyproject.toml, lock files | Create the research-assistant project with uv. |
| p01e08 | Errors, files and context managers | Handle failures deliberately and always release resources. | exceptions, try and except, tracebacks, file handling, with statement, JSON | Save and load the paper library as JSON. |
| p01e09 | Classes and dataclasses | Model a domain with objects, without over-using them. | classes, methods, self, inheritance, dataclasses | Model Paper and Chunk as dataclasses. |
| p01e10 | Type hints and static checking | Describe data with types and catch mistakes before running. | type hints, generics, Protocol, mypy, Ruff | Add types and checks to the whole package. |
| p01e11 | Decorators | Read and write decorators, the syntax that frameworks are built on. | functions as values, closures, decorators | Time and log slow functions. |
| p01e12 | Async and await | Explain the event loop and wait on many things at once. | concurrency, event loop, coroutines, async and await, task groups | Fetch several papers at the same time. |
| p01e13 | Testing with pytest | Write tests that give you the confidence to change code. | automated tests, pytest, assert, fixtures, test doubles | Cover the package with tests. |
| p01e14 | Debugging practical applications | Find the cause of a bug methodically instead of guessing. | reproducing a bug, breakpoints, pdb debugger, logging, debugging async code | Track down three real bugs in the assistant, then lock each fix in with a test. |

## Phase 2: FastAPI from Absolute Zero

Build a documented, validated and tested HTTP API.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p02e01 | What happens in an HTTP request | Read a raw request and response and explain every part. | HTTP, client and server, URL, HTTP methods, status codes, headers, curl | Inspect a public API by hand. |
| p02e02 | Your first FastAPI app | Run a web server and explain which part does what. | API, web framework, FastAPI, ASGI, Uvicorn, OpenAPI docs | The assistant answers its first request. |
| p02e03 | Path and query parameters | Accept typed input from the URL. | path parameters, query parameters, input validation | Look up and filter papers. |
| p02e04 | Request bodies with Pydantic | Validate incoming JSON and return clear errors. | Pydantic, request body, schema, validation errors | Add papers through the API. |
| p02e05 | Responses, status codes and errors | Design responses that clients can rely on. | response models, HTTPException, exception handlers | Give the API consistent errors. |
| p02e06 | Dependency injection | Share resources between endpoints without global state. | dependency injection, Depends, lifespan | Inject settings and storage. |
| p02e07 | Routers and application structure | Split endpoints into routers, and organise services and settings so the app can grow. | routers, service layer, environment variables, settings management | Move to the final project layout. |
| p02e08 | The request lifecycle and middleware order | Follow a request through every layer, and predict the order in which middleware runs. | request lifecycle, middleware, middleware execution order | Add request ids and timing, and prove the order with a trace. |
| p02e09 | Async endpoints and background work | Decide between async and sync endpoints and avoid blocking the server. | blocking calls, thread pool, background tasks | Process an upload after responding. |
| p02e10 | Browsers, origins and CORS | Explain why a browser blocks a request that curl allows, and configure CORS safely. | origin, same-origin policy, CORS, preflight requests | Allow the assistant's web page, and nothing else, to call the API. |
| p02e11 | Connecting React to FastAPI | Build a small React page that calls the API and handles loading, errors and validation messages. | React components and state, fetch, browser developer tools, typed API client | Give the assistant its first web page. |
| p02e12 | Testing an API | Test endpoints without starting a server. | TestClient, dependency overrides, integration tests | Test every endpoint. |

## Phase 3: PostgreSQL, SQLAlchemy and Backend Development

Store data safely and evolve it over time.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p03e01 | Why databases exist | Explain what a database guarantees that a file does not. | database, PostgreSQL, tables, Docker, containers, psql | Run PostgreSQL locally in a container. |
| p03e02 | SQL from scratch | Create, read, update and delete rows. | SQL, primary keys, CRUD, WHERE, ORDER BY | Create the papers table by hand. |
| p03e03 | Relationships and joins | Model related data and query across it. | foreign keys, joins, aggregation, constraints | Connect papers, authors and chunks. |
| p03e04 | Transactions and indexes | Keep data correct under failure and make queries fast. | transactions, isolation, indexes, EXPLAIN | Speed up a slow search. |
| p03e05 | SQLAlchemy models | Map Python classes to tables and know what SQL results. | driver, ORM, SQLAlchemy, engine, mapped classes | Replace the in-memory library. |
| p03e06 | Sessions and queries | Load and change data without surprises. | session, unit of work, select, N+1 queries, async session | Write the paper repository. |
| p03e07 | Migrations with Alembic | Change a live schema step by step. | schema migrations, Alembic | Put the schema under version control. |
| p03e08 | Connecting FastAPI and PostgreSQL | Give each request its own session and test against a real database. | connection pool, session per request, test database | The API persists everything. |
| p03e09 | Authentication and authorisation | Know who is calling and what they may do. | authentication, authorisation, password hashing, access tokens, JWT | Give each user a private library. |

## Phase 4: LLM Foundations and API Integration

Call language models reliably and get usable data back.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p04e01 | What a language model does | Explain tokens, context and next-token prediction without hand-waving. | LLM, tokens, context window, training and inference, sampling, hallucination | Count the tokens in a paper. |
| p04e02 | Your first model call | Call an LLM API and read its response and its cost. | LLM API, API keys, messages, system prompt, token usage | Summarise one abstract. |
| p04e03 | Prompting as engineering | Write prompts that are specific, testable and versioned. | prompt design, few-shot examples, prompt templates | Write the summary prompt. |
| p04e04 | Structured output | Get validated objects from a model instead of loose text. | structured output, JSON Schema | Extract findings and methods from a paper. |
| p04e05 | Streaming responses | Show an answer while it is still being written. | streaming, server-sent events | Stream answers through the API. |
| p04e06 | Tool calling | Let a model request actions that your code performs. | tool calling, tool schema | Let the model look up a paper. |
| p04e07 | Timeouts, retries and rate limits | Keep working when the provider is slow or refuses. | timeouts, retries, exponential backoff, rate limits, idempotency | Wrap the client so that failures are handled. |
| p04e08 | Proprietary and open models | Choose between a hosted proprietary model and an open one, on evidence. | proprietary models, open-weight and open-source models, model licences, model parameters, model selection | Compare candidate models on the assistant's own tasks. |
| p04e09 | Local inference with Ollama | Run a model on your own machine and know what hardware it needs. | local inference, quantisation, GPU and memory limits, Ollama | Run the summary feature without an external provider. |
| p04e10 | A provider-neutral LLM layer | Swap hosted and local models without touching the rest of the app. | adapter pattern | Finish the assistant's LLM service, with a hosted and a local model behind it. |

## Phase 5: Embeddings and RAG

Answer questions from documents, with sources.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p05e01 | Meaning as numbers | Explain embeddings and compare two texts. | vectors, embeddings, cosine similarity | Find the most similar abstract. |
| p05e02 | Vector search with pgvector | Store embeddings in PostgreSQL and search them. | pgvector, nearest-neighbour search, HNSW index | Add semantic search. |
| p05e03 | Reading documents | Extract clean text and structure from PDFs. | document parsing, metadata | Upload a PDF. |
| p05e04 | Chunking | Split documents so that retrieval finds complete ideas. | chunking, chunk overlap | Split papers by section. |
| p05e05 | Your first RAG pipeline | Connect retrieval and generation, and cite sources. | RAG, grounding, citations | Ask a question and get a cited answer. |
| p05e06 | Hybrid search and reranking | Combine keyword and semantic search and improve the order. | full-text search, hybrid search, rank fusion, reranking | Improve retrieval on hard questions. |
| p05e07 | Evaluating RAG | Measure retrieval and answers instead of guessing. | evaluation set, recall, faithfulness, LLM as judge | Build the evaluation suite. |
| p05e08 | An ingestion pipeline | Process many documents safely and resume after failure. | job queue, worker, ingestion pipeline | Ingest papers in the background. |

## Phase 6: AI Agents and LangGraph

Build agents that plan, act, recover and ask for approval.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p06e01 | What an agent is | Tell an agent from a workflow and know when to use neither. | agent, workflow, agent loop | Decide which parts of the assistant need an agent. |
| p06e02 | An agent loop by hand | Build an agent without a framework, so that nothing is magic. | stopping conditions, tool errors | Write a small research agent. |
| p06e03 | LangGraph fundamentals | Express an agent as a graph of steps with shared state. | LangGraph, graph state, nodes and edges, reducers | Rebuild the agent in LangGraph. |
| p06e04 | Routing and loops | Control what runs next and guarantee that it ends. | conditional edges, recursion limit | Search again when evidence is weak. |
| p06e05 | Persistence and memory | Pause, resume and remember across conversations. | checkpointer, threads, long-term memory | Give the assistant conversations. |
| p06e06 | Human in the loop | Stop for approval before an action that matters. | interrupts, approval step | Approve a research plan first. |
| p06e07 | Multi-step research | Split a question, research in parallel and combine the results. | planner, parallel branches, synthesis | Write a cited research report. |
| p06e08 | Testing and evaluating agents | Check the path an agent takes as well as its answer. | trajectory evaluation, recorded responses | Add agent tests. |

## Phase 7: Production AI Engineering

Run the system for real users, safely and affordably.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p07e01 | Packaging with Docker | Build a small, repeatable image of the application. | Dockerfile, image layers, Docker Compose | Containerise the API and the worker. |
| p07e02 | Cloud hosting | Choose where to run an application, and put it on the internet. | cloud provider, virtual machines, managed services, regions, DNS | Host the assistant and its database. |
| p07e03 | Nginx and reverse proxying | Put a proxy in front of the app and serve it over HTTPS. | reverse proxy, Nginx, HTTPS certificates, TLS termination, proxy headers | Serve the web page and API from one address, with streaming intact. |
| p07e04 | Secrets management | Store, deliver and rotate credentials without leaking them. | secrets manager, secret rotation, least privilege | Move every key out of files. |
| p07e05 | CI/CD | Check and ship every change automatically. | Git, CI, CD, container registry, database migrations in a release | Build the delivery pipeline. |
| p07e06 | Load balancing and zero-downtime releases | Run several instances, share traffic between them, and roll back safely. | load balancer, health checks, horizontal scaling, rolling release, rollback | Run two instances and release without dropping a request. |
| p07e07 | Observability | Find out what happened in production, and why. | structured logging, metrics, distributed tracing, OpenTelemetry | Trace a question from request to answer. |
| p07e08 | Cost and latency | Find where time and money go and reduce both. | percentiles, caching, prompt caching, batching | Set and meet a budget per question. |
| p07e09 | Security for LLM applications | Defend against prompt injection and data leaks. | prompt injection, output handling, threat model | Threat-model the assistant. |
| p07e10 | Evaluation in production | Release prompt and model changes without breaking quality. | regression gate, online evaluation, feedback loop | Block a release that lowers quality. |

## Phase 8: Forward Deployed Engineering

Turn a vague customer problem into software that is used.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p08e01 | What a forward deployed engineer does | Describe the role and how it differs from product engineering and consulting. | forward deployed engineering | Meet the fictional customer for the next phases. |
| p08e02 | Discovery | Interview users and find the problem behind the request. | discovery interview, workflow mapping, success metric | Map how the customer does research today. |
| p08e03 | Running a customer workshop | Plan and lead a session that ends with decisions, not notes. | workshop agenda, stakeholder map, decision log | Run a scripted workshop with the fictional customer. |
| p08e04 | Working with ambiguous requirements | Turn a vague or contradictory request into something that can be built and tested. | ambiguous requirements, clarifying questions, acceptance criteria, prototype as a question | Turn "make research faster" into testable requirements. |
| p08e05 | Scoping and proving value | Define a small pilot with a clear pass or fail. | pilot, pilot scope, assumption test | Write the pilot plan. |
| p08e06 | Working in a customer's environment | Deliver inside constraints that you do not control. | deployment constraints, data access, configuration over forks | Adapt the assistant without forking it. |
| p08e07 | Debugging a customer's environment | Diagnose a failure on systems that you can't fully see or access. | layer-by-layer diagnosis, network and proxy faults, diagnostic bundle, safe remote debugging | Find out why the assistant works for you and fails for the customer. |
| p08e08 | Handling a production incident | Restore service first, communicate clearly, and learn from what happened. | incident severity, mitigation before root cause, incident communication, runbook, blameless review | Work through a simulated outage and write its review. |
| p08e09 | Demos, trust and handover | Explain limits honestly and leave a system others can run. | demo design, handover | Run the demo and hand over the runbook. |
| p08e10 | From one customer to a product | Decide what to generalise and what to leave custom. | generalisation, field feedback | Feed pilot lessons back into the core. |

## Phase 9: Enterprise AI Integration

Fit the assistant into a large organisation.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p09e01 | Single sign-on | Let employees sign in with their company account. | OAuth 2.0, OpenID Connect, single sign-on | Add company sign-in. |
| p09e02 | Permissions-aware retrieval | Never show a user a document they may not open. | access control lists, row-level security, multi-tenancy | Filter retrieval by permission. |
| p09e03 | Connecting enterprise systems | Sync data from systems of record. | connectors, webhooks, incremental sync | Sync a document store. |
| p09e04 | Model Context Protocol | Expose tools to any compatible AI application. | Model Context Protocol, MCP server | Offer the assistant's search as a tool. |
| p09e05 | Privacy, audit and compliance | Answer the questions a security review will ask. | personal data, audit log, data retention, data residency | Add an audit trail. |
| p09e06 | Governance and rollout | Introduce an AI system to an organisation responsibly. | model governance, staged rollout, change management | Plan the rollout. |

## Phase 10: Complete Production Project

Build the AI Research Assistant end to end.

| Episode | Title | Afterwards you can | Explained from scratch | Research Assistant |
| --- | --- | --- | --- | --- |
| p10e01 | Requirements and architecture | Turn needs into a design and defend its trade-offs. | architecture decision record | Write the design. |
| p10e02 | Foundation and data model | Set up the repository, schema and pipeline. | Nothing new: it combines earlier episodes | Create the production repository. |
| p10e03 | Ingestion and search | Take a PDF to searchable, permission-aware chunks. | Nothing new: it combines earlier episodes | Finish ingestion and search. |
| p10e04 | The research agent | Build the full graph with approval and citations. | Nothing new: it combines earlier episodes | Finish the agent. |
| p10e05 | API, streaming and evaluation | Expose the agent and prove its quality. | Nothing new: it combines earlier episodes | Finish the API and evaluations. |
| p10e06 | Launch and review | Deploy, load-test and plan what comes next. | load testing | Ship version 1.0. |
