# APEX WORKS editorial refresh

## Scope and decisions

- Unified the demo as APEX WORKS: illustrated motorsport culture, machine design and the paddock. This was inferred from the original project dominant racing visual direction.
- Preserved routes and major interactive structures, including About chapters, Team search, Gallery lightbox/films, Journal filters and Collection detail views.
- No changes to CMS code, admin output or content schema. No dependencies added. No generated photographs are included.
- Curated media: 18 genuine Pexels photographs, 12 additional optimized legacy stills/posters, and two existing silent H.264 clips. Source register: [CURATED_MEDIA.md](CURATED_MEDIA.md). Legacy original rights remain unverified.
- Previous project material is retained at original paths to avoid breaking legacy CMS records or destroying assets. The visible frontend uses the organized curated library.
- The contact page and collection are explicitly demo experiences; no messages, orders or payments are submitted.

## Validation

- PASS: TypeScript (tsc --noEmit --pretty false).
- PASS: ESLint across app components lib config data hooks.
- PASS: git diff --check; shell script syntax; stock asset restore no-op; 30 WebP images decoded; two silent H.264 video streams verified.
- BLOCKED: local server binding (EPERM) and production build subprocess creation (EPERM from Node spawn, surfaced by Next as an inability to parse TypeScript configuration). No live viewport screenshots or browser interaction test could be completed.
- New stock video binaries could not be retrieved; run bash scripts/fetch-curated-media.sh --videos with internet access to obtain separately named licensed candidates, then select appropriate replacements for hero/gallery. Do not distribute legacy clips commercially before rights verification.
- Dependencies were temporarily linked from a matching existing local Next.js 16.3.5 installation for validation. Temporary link is not part of the deliverable. Fresh installation is required if this project still lacks node_modules.

## Exact file inventory

| Status | File | Purpose |
| --- | --- | --- |
| Modified | `app/about/page.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `app/contact/page.tsx` | Improve transparent demo contact experience or shared theme. |
| Modified | `app/gallery/[slug]/page.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `app/gallery/page.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `app/globals.css` | Centralize warm paper, signal-lime accent and font utilities. |
| Modified | `app/layout.tsx` | Apply self-hosted project fonts and consistent metadata. |
| Modified | `app/merch/page.tsx` | Support real-photo concept catalogue and consistent theme. |
| Modified | `app/news/[slug]/page.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `app/news/page.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `app/page.tsx` | Compose cinematic hero and edited homepage chapters. |
| Modified | `app/team/page.tsx` | Support concept role directory, car stage, real imagery and honest labels. |
| Modified | `components/directory/EmptyResults.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/features/about/AboutHero.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `components/features/about/AcademicsSection.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `components/features/about/AlumniSection.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `components/features/about/CampusLifeSection.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `components/features/about/CouncilCard.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `components/features/about/FacultySection.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `components/features/about/ProgrammeAccordion.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `components/features/about/ResearchSection.tsx` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `components/features/contact/ChannelsSection.tsx` | Improve transparent demo contact experience or shared theme. |
| Modified | `components/features/contact/ContactDetails.tsx` | Improve transparent demo contact experience or shared theme. |
| Modified | `components/features/contact/ContactFaq.tsx` | Improve transparent demo contact experience or shared theme. |
| Modified | `components/features/contact/ContactForm.tsx` | Improve transparent demo contact experience or shared theme. |
| Modified | `components/features/contact/ContactHero.tsx` | Improve transparent demo contact experience or shared theme. |
| Modified | `components/features/contact/ContactPage.tsx` | Improve transparent demo contact experience or shared theme. |
| Modified | `components/features/contact/VisitSection.tsx` | Improve transparent demo contact experience or shared theme. |
| Modified | `components/features/gallery/EventHero.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/EventPhotos.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/GalleryClosing.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/GalleryEvents.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/GalleryFilms.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/GalleryFilterBar.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/GalleryHero.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/GalleryLightbox.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/LiteVideo.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/gallery/MoreEvents.tsx` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `components/features/home/HeroContent.tsx` | Chapter-specific headline and route action. |
| Modified | `components/features/home/HeroSection.tsx` | Three selectable scenes, timed transitions, play/pause and reduced motion. |
| Modified | `components/features/home/HeroStats.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/features/home/NewsAndRecruiters.tsx` | Integrate journal and editorial discipline ribbon. |
| Modified | `components/features/home/NewsSection.tsx` | Remove fake social links; link actual journal. |
| Modified | `components/features/home/RecruiterMarquee.tsx` | Replace unrelated company logos with editorial disciplines. |
| Modified | `components/features/leadership/LeadershipCard.tsx` | Use new editorial chapter cards, photography and responsive motion. |
| Modified | `components/features/leadership/LeadershipStackSection.tsx` | Use new editorial chapter cards, photography and responsive motion. |
| Modified | `components/features/merch/MerchDetailsStrip.tsx` | Support real-photo concept catalogue and consistent theme. |
| Modified | `components/features/merch/MerchFilterBar.tsx` | Support real-photo concept catalogue and consistent theme. |
| Modified | `components/features/merch/MerchPage.tsx` | Support real-photo concept catalogue and consistent theme. |
| Modified | `components/features/merch/MerchProductIndex.tsx` | Support real-photo concept catalogue and consistent theme. |
| Modified | `components/features/merch/MerchQuickView.tsx` | Support real-photo concept catalogue and consistent theme. |
| Modified | `components/features/navigation/FullscreenMenu.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/features/navigation/Navbar.tsx` | Persistent contrast-safe responsive navigation. |
| Modified | `components/features/news/ArticleBody.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/news/ArticleHero.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/news/ContinueStories.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/news/NewsArchive.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/news/NewsClosing.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/news/NewsFeatured.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/news/NewsFilterBar.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/news/NewsHero.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/news/NewsPage.tsx` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `components/features/team/CarSection.tsx` | Support concept role directory, car stage, real imagery and honest labels. |
| Created | `components/features/team/DriverRoleProfile.tsx` | Support concept role directory, car stage, real imagery and honest labels. |
| Modified | `components/features/team/DriversSection.tsx` | Support concept role directory, car stage, real imagery and honest labels. |
| Modified | `components/features/team/TeamHero.tsx` | Support concept role directory, car stage, real imagery and honest labels. |
| Modified | `components/features/team/TeamPage.tsx` | Support concept role directory, car stage, real imagery and honest labels. |
| Created | `components/features/team/TeamRoleCard.tsx` | Support concept role directory, car stage, real imagery and honest labels. |
| Created | `components/features/team/TeamRoleList.tsx` | Support concept role directory, car stage, real imagery and honest labels. |
| Modified | `components/features/why-recruit/WhyRecruitHorizontalScroll.tsx` | Replace inaccurate figures with editorial intro and real photography. |
| Modified | `components/shared/layout/StickyIndexBar.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/Accordion.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/Checkbox.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/Field.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/FitImage.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/FormStatus.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/SearchInput.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/SegmentedControl.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/Select.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/TextArea.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/shared/ui/ZoomViewer.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/ui/BackToTop.tsx` | Align shared surface and accent styling with refreshed identity or page metadata. |
| Modified | `components/ui/LogoBadge.tsx` | Unified APEX WORKS wordmark. |
| Modified | `components/ui/SiteFooter.tsx` | Rebuild footer as a navigable editorial close. |
| Modified | `config/contact.ts` | Replace invented studio address/contact data with clear demo configuration. |
| Modified | `data/news.ts` | Five original motorsport editorial articles with accurate photo captions. |
| Created | `docs/CURATED_MEDIA.md` | Record stock source URLs, author credits, licenses, and uncertain legacy provenance. |
| Created | `docs/EDITORIAL_REFRESH.md` | Document work, validation and per-file inventory. |
| Modified | `lib/about/alumni.ts` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `lib/about/campus-life.ts` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `lib/about/content.ts` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `lib/about/facts.ts` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `lib/about/faculty.ts` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `lib/about/programmes.ts` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `lib/about/research.ts` | Preserve six-chapter About structure, replace institution-specific content and imagery; align palette. |
| Modified | `lib/gallery/config.ts` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `lib/gallery/data.ts` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `lib/gallery/films.ts` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `lib/gallery/types.ts` | Curate archive, photo discovery or local film playback; align palette. |
| Modified | `lib/home/leadership.ts` | Use new editorial chapter cards, photography and responsive motion. |
| Modified | `lib/home/news.ts` | Link home story cards to the journal articles. |
| Deleted | `lib/home/recruiters.ts` | Remove obsolete IITK recruiter-logo data and affiliation claims. |
| Modified | `lib/home/why-recruit.ts` | Introduce three editorial subjects without fabricated metrics. |
| Modified | `lib/merch/config.ts` | Set transparent concept collection identity. |
| Modified | `lib/merch/data.ts` | Six accurately labeled real-photo references, illustrative prices and no live checkout. |
| Modified | `lib/news/config.ts` | Support coherent journal content, article/archive presentation and theme. |
| Modified | `lib/site/constants.ts` | Define cinematic chapters and coherent global identity. |
| Modified | `lib/site/footer.ts` | Remove fictional contact details and define actual routes. |
| Modified | `lib/site/menu.ts` | Curate genuine imagery and page-specific menu previews. |
| Modified | `lib/site/navigation.tsx` | Centralize the primary header links. |
| Modified | `lib/team/members.ts` | Support concept role directory, car stage, real imagery and honest labels. |
| Modified | `lib/team/sections.ts` | Support concept role directory, car stage, real imagery and honest labels. |
| Modified | `lib/tokens.ts` | Align shared surface and accent design tokens. |
| Created | `public/media/curated/architecture/atelier.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/engineering/components.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/engineering/machining.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/engineering/workshop.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/films/studio-walkaround.mp4` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/films/studio-walkaround.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/films/track-session.mp4` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/films/track-session.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/material/technical-fabric.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/merch/bottle.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/merch/cap.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/merch/duffel.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/merch/gloves.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/merch/shell.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/merch/sweatshirt.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/crew-service.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/crew.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/driver-gloves.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/driver.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/garage.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/gt-profile.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/headlights.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/night-race.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/pitlane.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/race-action.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/race-corner.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/race-speed.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/studio-front.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/studio-profile.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/studio-threequarter.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/track-overview.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `public/media/curated/track/track-traffic.webp` | Optimized verified photo or film; see source register for provenance. |
| Created | `scripts/fetch-curated-media.sh` | Restore verified stock photos and attempt licensed film candidates on a connected machine. |
