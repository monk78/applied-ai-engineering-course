# 1. One database for everything

Status: accepted, 4 January 2027

## Situation
We need tables, and a search by meaning in 720,000 chunks.

## Decision
PostgreSQL with pgvector. No separate vector database.

## Why not the others
A vector database is faster with many millions of chunks. But it would know
nothing about our permissions, and Priya would have to run a second system.

## The price
A big search and a big import can slow each other down.

## Look again when
we have more than 5 million chunks, or a search takes over a second.
