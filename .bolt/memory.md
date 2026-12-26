# Project memory

## Product intent & audience

- Personal portfolio site for Ankit Puri, Java Full Stack Developer, targeting recruiters/hiring managers.
- Content is fact-driven: no invented numbers, links, or credentials. User explicitly prohibits fabricated proficiency percentages, stats, or external links.
- Sections: Hero, About, Experience, Skills, Projects, Education, Contact, Footer.

## Brand personality & voice

- Professional, honest, concise first-person. Only user-supplied facts appear on the site.

## Visual design & UX direction

- Existing dark theme with orange/yellow accents, palette, and animations preserved on all updates.
- Skills section: three stacked layers connected by vertical gradient lines, each with icon + one-line label — Frontend ("What users see and click"), Backend ("Logic, APIs, security and data"), Tools ("How I build, test and ship"). Each technology is a chip with its official logo; backend chips grouped into APIs, Security, Data, Messaging, Core. Mobile-responsive. gRPC and Feign Client use a plug icon (no logo in icon set). Old SkillCard/SkillsInfo components deleted.
- Project cards show SVG illustrations (in `/public/projects/`: `civicconnect.svg`, `bookverse.svg`, `levellingup.svg`, dark background with orange/yellow accents) on both card and modal, with alt text; no external image links.
- Project modal shows Description, What I solved, Tech stack, image; closes via Esc, close button, or outside click; scrollable on mobile.
- UX invariant: page must scroll with mouse, touchpad, touch, and keyboard — including after opening/closing the modal.

## Decisions, constraints & rationale

- Fixed scroll bug: modal's scroll-lock effect ran on every render (locked `body` overflow on page load and never restored). Lock now applies only while modal is open and is removed on close.
- Experience section (Yenya Soft, 6 months) styled like Education cards; added to navbar.
- Contact: only email, GitHub, LinkedIn; Instagram/Facebook removed (not user-provided).
- Education: BCA entry reads "5th Semester (Currently Studying)"; SLC/SEE entries kept as user's own content.
- Skills use tabs → replaced by layered layout; no percentage bars anywhere (invented data).

## Open questions & assumptions

- Contact details are user-provided public info, assumed safe to display.
- If gRPC/Feign logos become available in the icon set, swap out the plug icon placeholder.