# ADR 002: React

Date: 2025-09-01

## Status
Accepted

## Context

This project aims to develop an Instructor Dashboard that delivers daily insights to instructors, identifying students who may require additional support. These insights are derived from skill gaps observed in lesson activities.

To effectively present these insights and enable user interaction, a robust frontend framework is essential. A frontend framework provides the necessary tools and abstractions to build dynamic, responsive, and maintainable user interfaces. It ensures that the dashboard can deliver a seamless experience, handle complex data visualizations, and support future enhancements as project requirements evolve.

## Decision

We have decided to use React for the Instructor Dashboard frontend.

### Rationale

- **Industry Popularity:** React is the most popular frontend framework in the industry, offering a large ecosystem, strong community support, and abundant resources for development and troubleshooting.
- **Consistency with Existing Lit Projects:** React is already in use by other Lit projects, enabling code reuse, easier onboarding, and consistent development practices across teams.

By choosing React, we align with industry standards and leverage existing expertise and infrastructure within the Lit ecosystem.


## Alternatives

### Vue
**For:**
- Simpler learning curve compared to React and Angular
- Good documentation and growing community
- Lightweight and fast
**Against:**
- Smaller talent pool compared to React
- Fewer enterprise-level integrations
- Not used in other Lit projects

### Svelte
**For:**
- Very fast and lightweight
- Minimal boilerplate, easy to write
- Compiles to highly efficient JavaScript
**Against:**
- Relatively new and less mature
- Smaller community and ecosystem
- Not used in other Lit projects

### Angular
**For:**
- Comprehensive framework with built-in solutions for routing, state, and forms
- Strong support from Google
- Good for large-scale applications
**Against:**
- Steeper learning curve
- More opinionated and complex than React
- Less flexibility and slower development for small teams
- Not used in other Lit projects


## Consequences

### Positive Consequences
- Easier onboarding and collaboration due to widespread React knowledge among developers.
- Access to a large ecosystem of libraries, tools, and community support.
- Consistency with other Lit projects, enabling code sharing and reuse.
- Improved maintainability and scalability due to React's established patterns.

### Negative Consequences
- Potential for increased bundle size if not managed carefully, due to React's ecosystem and dependencies.
- May require ongoing updates to keep up with React's frequent releases and breaking changes.
- Developers preferring other frameworks (Vue, Svelte, Angular) may need to adapt to React's paradigms.


## References

- [React Documentation](https://react.dev/)
- [Vue Documentation](https://vuejs.org/)
- [Svelte Documentation](https://svelte.dev/)
- [Angular Documentation](https://angular.io/)
