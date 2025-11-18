# ADR 003: Tailwind

Date: 2025-09-01

## Status
Accepted

## Context

This project aims to develop an Instructor Dashboard that delivers daily insights to instructors, identifying students who may require additional support. These insights are derived from skill gaps observed in lesson activities.

To effectively present insights to users, it is crucial that the application maintains a consistent and visually appealing user experience. Consistency in UX aesthetics not only enhances user trust and comprehension but also ensures that insights are communicated clearly and efficiently. Additionally, the ability to rapidly iterate on design elements is essential for responding to user feedback, evolving requirements, and improving the overall look and feel of the application.

## Decision

By adopting a utility-first CSS framework like Tailwind CSS, the team can achieve both a unified design language and the flexibility to quickly adjust styles, enabling faster prototyping and refinement of the user interface as new insights and features are introduced.

## Alternatives

### Hand-written CSS
Hand-writing CSS provides maximum control over styles and avoids external dependencies. However, it is time-consuming, can lead to inconsistent design patterns, and increases maintenance overhead as the codebase grows. Collaboration is harder, and onboarding new developers takes longer due to lack of standardized utility classes.

### Bootstrap
Bootstrap is a widely used CSS framework that offers a set of pre-designed components and a rigid grid system. While it speeds up initial development and enforces consistency, it is less flexible for custom designs and can result in sites that look similar to others using Bootstrap. Its popularity has declined in favor of utility-first frameworks like Tailwind CSS, and customizing Bootstrap beyond its defaults can be cumbersome.

## Consequences

**Positive Consequences:**
- Rapid prototyping and iteration on UI components due to utility-first approach.
- Consistent design language across the application, improving UX and maintainability.
- Reduced need for custom CSS, lowering risk of style conflicts and bloat.
- Easier onboarding for new developers familiar with Tailwind CSS.

**Negative Consequences:**
- Increased bundle size if unused utilities are not purged, requiring proper configuration.
- Utility classes in markup can reduce readability for those unfamiliar with Tailwind.
- Dependency on Tailwind CSS for future development and updates.
- May require additional tooling or configuration for advanced customizations.

## References

- [Tailwind CSS](https://tailwindcss.com/)
- [Bootstrap](https://getbootstrap.com/)
