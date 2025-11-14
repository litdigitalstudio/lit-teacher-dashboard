# ADR 004: Postgres

Date: 2025-09-25

## Status
Accepted

## Context

This project aims to develop an Instructor Dashboard that delivers daily insights to instructors, identifying students who may require additional support. These insights are derived from skill gaps observed in lesson activities.

To support these insights, the backend must efficiently query and associate multiple tables of data, often involving complex relationships and aggregations. A performant, reliable, and feature-rich database is essential to reduce code complexity and ensure maintainability as the project scales.

## Decision

We have chosen PostgreSQL (Postgres) as the primary database for this project.

The thought behind the selection of Postgres was the need to query and associate multiple tables of data in a performant way, reducing the code complexity. In addition to its robust support for relational data and complex queries, Postgres natively supports JSON and JSONB data types, enabling flexible storage and querying of semi-structured data alongside traditional tables. This hybrid capability allows us to handle evolving data requirements without sacrificing performance or maintainability.

Postgres is also a fully open source, community-driven database, which means it benefits from rapid innovation, transparent development, and a large ecosystem of extensions and tools. Compared to proprietary or more corporately controlled alternatives, this ensures long-term sustainability, flexibility, and freedom from vendor lock-in.

## Alternatives

**1. MySQL:**
- Pros: Widely used, good performance, large community.
- Cons: Less advanced support for complex queries and data types compared to Postgres.
- Reason not chosen: Postgres offers richer features for data modeling and querying, which are critical for our use case.

**2. SQLite:**
- Pros: Simple setup, lightweight, good for prototyping.
- Cons: Not suitable for production-scale, concurrent access, or complex queries.
- Reason not chosen: Project requirements exceed SQLite's capabilities.

**3. NoSQL (MongoDB, DynamoDB):**
- Pros: Flexible schema, scalable for certain workloads.
- Cons: Poor fit for relational data and complex joins; increased code complexity for aggregations.
- Reason not chosen: The dashboard relies on relational data and multi-table associations, which are best handled by a relational database.

## Consequences

**Positive Consequences:**
- Enables efficient querying and association of multiple tables, supporting complex insights and analytics.
- Reduces backend code complexity by leveraging Postgres's advanced SQL features.
- Provides reliability, scalability, and strong community support.
- Aligns with industry standards and team experience.

**Negative Consequences:**
- Requires ongoing database administration and maintenance.
- Adds operational overhead compared to embedded databases like SQLite.
- May require additional configuration for high availability and backups.

## References

- https://www.postgresql.org/docs/
