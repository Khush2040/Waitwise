\# Waitwise - Decisions



\## 1. Data and Product Approach



Waitwise is an invented product concept for the Part 2 Premium Home Page track, so the homepage does not use an external data-ingestion pipeline.



Instead, I chose a client-side sample queue simulation to demonstrate the product interaction end-to-end. For this frontend assessment, I deliberately rejected introducing live third-party data and instead used a client-side sample simulation so the product experience could remain reliable, transparent, and focused.



This approach avoids unnecessary external dependencies and keeps the distinction between a product concept and real business data clear.



It also allows the experience to communicate the core product flow clearly:



CHECK -> JOIN -> TRACK -> ARRIVE



\## 2. Trade-off Under the Time Limit



I prioritized a polished, focused homepage and an interactive product demonstration over building production infrastructure such as a backend, authentication, persistent queue state, or real venue integrations.



The current queue simulation runs entirely on the client so the core experience can be demonstrated without unnecessary infrastructure.



With a full week, I would extend the prototype with persistent backend queue state, venue/operator controls, user sessions, real data synchronization, and production-grade loading, error, and recovery states.



\## 3. AI Tools and Personal Verification



AI tools were used during development for brainstorming, implementation assistance, code review, and refinement.



I did not treat generated output as final. I personally reviewed and tested the implementation and changed the generated work where it did not match the intended product behavior or design direction.



I specifically verified the CHECK -> JOIN -> TRACK -> ARRIVE flow, venue switching, no-wait states, queue progression, animated number updates, mobile navigation, responsive behavior at the required screen sizes, visual consistency, and production build.



The final product decisions, interaction behavior, visual direction, and scope were reviewed and refined manually.



\## 4. Honesty



Because Waitwise is an invented product concept, the homepage intentionally avoids fabricated social proof.



There are no fake testimonials, customer logos, user counts, ratings, statistics, or customer claims.



All queue information shown in the interactive experience is clearly presented as client-side sample data and does not represent live information from real businesses.



The product is demonstrated through its interface and interaction rather than invented proof.

