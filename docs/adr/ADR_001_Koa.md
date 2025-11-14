# ADR 001: Koa (with Ts.ED)

Date: 2025-09-01

## Status
Accepted

## Context

This project aims to develop an Instructor Dashboard that delivers daily insights to instructors, identifying students who may require additional support. These insights are derived from skill gaps observed in lesson activities.

To effectively deliver these insights and support integration with other systems, a robust backend framework is essential. A backend framework provides the necessary tools and abstractions to build scalable, maintainable, and secure APIs and services. It ensures that the dashboard can efficiently process data, manage authentication, and support future enhancements as project requirements evolve.

## Decision

We have chosen to standardize on Koa.js, enhanced with Ts.ED, as the primary backend framework. Ts.ED builds upon Koa.js by providing robust features such as Controllers, Services, and Dependency Injection, offering a solid architectural foundation for our application.

## Alternatives

We considered several alternatives before selecting Koa.js with Ts.ED:

**1. Python (e.g., FastAPI):**
	- *Pros:* Rich ecosystem, strong data science and analytics support, mature frameworks, large community.
	- *Cons:* Would require significant retraining for the team, increased integration effort with existing Node.js services, and potential duplication of infrastructure.
	- *Reason not chosen:* The Lit team has limited recent experience with Python for backend services, and related projects are already built with Node.js.

**2. Express.js (Node.js):**
	- *Pros:* Most popular Node.js framework, extensive documentation, large community, many plugins and middleware.
	- *Cons:* Minimal built-in architectural guidance, less modern middleware handling compared to Koa.js, and less support for TypeScript decorators and dependency injection out of the box.
	- *Reason not chosen:* While Express is widely adopted, the team has more experience with Koa.js, and Koa.js is already used in related projects, reducing onboarding and maintenance overhead.

Ultimately, Koa.js with Ts.ED was selected to leverage existing team knowledge, minimize rework, and ensure continuity with related projects beyond the proof-of-concept phase.

## Consequences

The decision to use Koa.js with Ts.ED has several positive and negative consequences:

**Positive Consequences:**
- Leverages existing team experience with Koa.js, reducing onboarding time and maintenance overhead.
- Ensures architectural consistency with related projects, supporting long-term maintainability.
- Ts.ED provides advanced features (Controllers, Services, Dependency Injection) that improve code organization and scalability.
- Reduces direct dependency on Koa.js by supplementing with Ts.ED, gaining access to a broader set of tools and documentation.
- Supports TypeScript natively, improving type safety and developer productivity.

**Negative Consequences:**
- Koa.js is less widely adopted than Express, resulting in fewer community resources and slower update cycles.
- Smaller ecosystem may mean fewer plugins and third-party middleware options compared to Express.
- Some team members may need to learn Ts.ED-specific patterns and abstractions, which could introduce a short-term learning curve.
- Potential risk if Ts.ED or Koa.js development slows or ceases, requiring future migration or additional support.

## References

[Ts.ED documentation](https://tsed.dev/)
[Koa.js documentation](https://koajs.com/)
[Express.js documentation](https://expressjs.com/)
[FastAPI documentation](https://fastapi.tiangolo.com/)