- Landing pages build on the shared kit in src/components/landing (RevealTitle, LandingSection, SplitHero, PriceCard); copy patterns there instead of importing from SabiduriaCiclica.tsx, which stays standalone.
- Service pages load CMS palette/fonts via src/hooks/useVisualSettings; why: one copy of the loader instead of per-page duplicates.
- Long-read pages (Filosofía, Términos) use landing/StickyToc (SideToc + PillToc + useActiveSection); why: one scroll-spy index pattern.
- Brand logo: header/footer use src/assets/santosha-logo-blanco.png (Header paints it as a mask); why: the white-background version shows a white oval on cream.
- Editable site lists (e.g. participaciones logos) live in src/data/*.ts; why: content changes in one place without touching components.
- Public review blocks use the ordered featured subset in data/resenas; Testimonios groups the full dataset and both reuse ReviewCapture with a scrollable enlargement dialog; why: original screenshots remain the source of credibility and mobile readers can enlarge them without transcriptions.
- Framed reviews share ResenaImage's fixed-aspect contain wrapper and switch instantly without depth under reduced motion; why: original screenshots remain unaltered.
- Site-wide editorial theme lives in the `.lux` CSS scope (index.css), applied by ThemeScope in App.tsx to an allow-list of routes; why: CMS writes vars on :root, and admin must keep its own look (clase gratuita now uses the shared Header and .lux scope in all three variants).
- Every public landing (including Sabiduría Cíclica) uses components/Header + SiteFooter; LegacyHeader is unused; why: one centered-logo header with identical scroll behaviour.
- ScrollFillText is static unless `animated` is passed; why: word-by-word lighting is reserved for one section.

- Shared review blocks use flat light backgrounds without photographs or blur; why: uncluttered reviews and high-contrast controls remain legible.
- Waitlist admin edits update only estado and verify the returned row before confirming success; why: column grants protect all other registration fields and failed saves must roll back locally.
- Public insert forms use components/Honeypot and DB rate-limit trigger enforce_public_insert_rate_limit (60/min per table); why: no IP available client-side, spam protection lives in the database.
- React Bits source adaptations live in components/reactbits with scoped editorial CSS; share existing path photographs via data/caminos and use native window scrolling with a normal reduced-motion list, so unrelated sections and reviews remain unchanged.
- Video gallery dialogs reuse VideoEmbed with opt-in autoplay and conditionally mount the player; restore focus to the originating card on close and apply .lux to the portaled dialog so playback stops and editorial font tokens survive outside the page scope.

- Home paths are real links with desktop hover/focus-only photographic previews and no mobile photos; why: choosing a path navigates directly without selection controls.
- SituationsGrid compact mode is opt-in for individual therapy; why: other service-page layouts stay unchanged.
- IndividualPriceCards derives original package price and savings from data/individualPrices; why: discount amounts cannot drift from session prices.

- Home and Testimonios share NewsletterSection; newsletter-subscribe validates consent and inserts only, while database normalization and serialized duplicate suppression prevent membership disclosure; why: subscriptions stay private and no email is sent.
- NewsletterSection stacks copy above a cropped-margin, complete portrait below 768px; tablet and desktop retain the existing bottom-right banner composition; why: mobile needs a legible full-width form and a large figure without obscuring consent.

- The unlinked noindex cover proposal reuses HomeSections without changing Home rendering; its header and CSS are route-local so experiments never restyle the live pages.

- Home uses only the static index.html WebSite/Person/ProfessionalService graph, without a second Seo graph; why: duplicate business entities can contradict contact details.

- CursoIniciacionYoga gates every unconfirmed fact (dates, durations, pending FAQs, module detail) behind the MOSTRAR_PROXIMAMENTE flag at the top of the page, and its FAQ JSON-LD is built from the visible list; why: unapproved data never ships and structured data matches the page.
- CMS page public reads require published IS TRUE at the database layer while the existing admin policy retains draft access; why: client filters cannot protect unpublished content.

- ProgramPhoto fit "cover-when-wide" covers only frames at least 16:9 wide and otherwise contains over photoBg (edge-tone gradients for the course photo); why: the horizontal course photo must never lose the feet, and no current card frame is that wide.
- The course hero overlays text on the photo only from 1280px, with vw-scaled spacing and title; below that the photo is a 16:9 block above the text; why: narrower heroes cannot hold the text on the wall area without covering the pose.

- Course enrollment prices render their numeric values directly, never through CountUp; why: intermediate animated amounts would misstate the actual charge.
