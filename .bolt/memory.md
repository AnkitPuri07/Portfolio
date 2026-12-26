# Project memory

## Product intent & audience

- Personal portfolio site for Ankit Puri, Java Full Stack Developer, targeting recruiters/hiring managers.
- Content is fact-driven: no invented numbers, links, or credentials. User explicitly prohibits fabricated proficiency percentages, stats, or external links.
- Sections: Hero, About, Experience, Skills, Projects, Education, Contact, Footer.

## Brand personality & voice

- Professional, honest, concise first-person. Only user-supplied facts appear on the site.

## Visual design & UX direction

- Existing design, color palette, and animations must be preserved on all content updates.
- Skill cards: text-based with hover animation; no percentage proficiency bars (removed as invented data).
- Project cards open a modal (no "Live demo" buttons — no live links exist). Modal shows Description, What I solved, Tech stack, images; closes via Esc, close button, or outside click; must work/scroll on mobile.
- Project images live in `/public/projects/`: `civicconnect.png`, `bookverse.png`, `levellingup.png`; images need alt text. Images are not yet added by the user (pending).

## Decisions, constraints & rationale

- Experience section added (Yenya Soft, 6 months) styled like existing Education cards; added to navbar.
- Skills organized into tabs: Backend, Data, Frontend, Tools.
- Contact: only email, GitHub, LinkedIn; Instagram/Facebook removed (not user-provided).
- Education: BCA entry updated to "5th Semester (Currently Studying)"; pre-existing SLC/SEE entries kept as user's own content.
- Builds compile after content changes; design untouched.

## Open questions & assumptions

- Project screenshots not yet added to `public/projects/` — cards/modal show empty image areas until user supplies the three PNGs.
- Keychain details (email/GitHub/LinkedIn) are user-provided public contact info, assumed safe to display.