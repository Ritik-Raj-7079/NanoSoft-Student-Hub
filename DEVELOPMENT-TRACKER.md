# StudyDesk Development Tracker

**Product:** StudyDesk — A NanoSoft Product  
**Tagline:** Learn Better. Build Your Future.  
**Initial audience:** GTU Diploma Computer Engineering, Semester 3  
**Development constraint:** Android-phone-first project management and testing  
**Repository:** https://github.com/Ritik-Raj-7079/NanoSoft-Student-Hub  
**Live website:** https://ritik-raj-7079.github.io/NanoSoft-Student-Hub/

This document is the source of truth for milestone planning. Update it after each verified milestone. A feature is not marked complete until it has been implemented, tested, and its deployment has been checked.

## Working rules

1. Build one milestone at a time; do not start the next major milestone while critical issues remain.
2. Keep the website responsive and practical on a small Android screen.
3. Prefer reusable components and simple, maintainable technology.
4. Never publish fake PDF links, placeholder downloads, or unverified syllabus claims.
5. Protect student data; use least-privilege access and avoid exposing secrets in repository code.
6. Keep essential learning resources useful and accessible. Monetisation must be transparent and must not undermine student trust.
7. Record implementation commits, test results, deployment status, known issues, and next steps.
8. The user tests the live experience on Android; the assistant handles repository work through connected tools where available.

## Milestone overview

| ID | Milestone | Scope | Status |
|---|---|---|---|
| M0 | Project baseline and tracking | Confirm repository, deployment, workflow, and development rules | Complete |
| M1 | Website foundation and experience | Finalise shared design system, navigation, responsive layouts, accessibility, and page consistency | In progress |
| M2 | Academic resource library | Subject pages and real PDF tables for Notes, Q&A, IMPs, syllabus, and previous papers | Planned |
| M3 | Practice and examination tools | MCQs, chapter tests, mock tests, model papers, result explanations | Planned |
| M4 | Student accounts and dashboard | Authentication, profiles, bookmarks, history, progress synchronisation | Planned |
| M5 | Admin and content management | Secure admin access, resource uploads, subject/unit management, publishing workflow | Planned |
| M6 | Study tools | Calculators, converters, timers, planners, revision helpers | Planned |
| M7 | AI learning assistant | Grounded explanations, answer assistance, PDF Q&A, quiz generation | Planned |
| M8 | Community and notifications | Moderated discussions, study groups, relevant notifications | Planned |
| M9 | Sustainable monetisation | Carefully designed free/premium plans, billing, analytics, privacy and compliance | Planned |
| M10 | Expansion | More GTU branches/semesters and potentially other institutions | Planned |

## M0 — Project baseline and tracking

- [x] Confirm repository and default branch.
- [x] Confirm repository write access.
- [x] Confirm GitHub Pages deployment workflow.
- [x] Verify latest deployment for shared theme commit `c28806d5`.
- [x] Establish this milestone tracker.

**Baseline verification (31 December 2026):**
- Repository: public, default branch `main`.
- Latest shared-theme commit: `c28806d5`.
- GitHub Actions run: completed successfully.
- Deployment URL: https://ritik-raj-7079.github.io/NanoSoft-Student-Hub/

## M1 — Website foundation and experience

**Goal:** Deliver a consistent, polished, mobile-first experience across all existing pages before expanding functionality.

- [ ] Review every existing page on mobile-sized layouts.
- [ ] Finalise global header, navigation, footer, typography, spacing, colours, cards, buttons, forms, tables, and dialogs.
- [ ] Apply the approved StudyDesk navy/royal-blue/gold visual identity consistently.
- [ ] Verify the supplied StudyDesk logo is legible on dark and light backgrounds.
- [ ] Fix navigation, broken links, duplicate sections, and inconsistent page components.
- [ ] Improve accessibility: contrast, focus states, labels, touch targets, and semantic structure.
- [ ] Check page loading, empty states, errors, and narrow-screen overflow.
- [ ] Test all primary links and interactions on Android.
- [ ] Verify successful deployment.

**Acceptance criteria:** Existing pages share one coherent design system, work at common phone widths without horizontal overflow, have functional navigation and controls, and pass the agreed Android review.

## Milestone update log

| Date | Milestone | Update |
|---|---|---|
| 2026-12-31 | M0 | Repository and deployment baseline verified; tracker added. |
| 2026-12-31 | M1 | Navy/gold homepage and shared theme committed; full-page Android review remains. |

## Current next action

Continue M1 with a page-by-page audit and issue list. Do not begin authentication, payments, AI APIs, or other advanced backend features until the foundation and resource-library architecture are agreed and stable.


## M1 — Page-by-page source audit (1 January 2027)

**Repository audit completed; Android visual verification is still pending.**

Pages and shared assets inspected:
- Homepage: `index.html`
- Subject directory: `subjects.html`
- Subject overview pages: `data-structures.html`, `rdbms.html`, `operating-systems.html`
- Resource libraries: `ds-resources.html`, `rdbms-resources.html`, `fos-resources.html`, `cn-resources.html`, `def-resources.html`, `rwpd-resources.html`
- Utility pages: `notes.html`, `question-bank.html`, `saved-questions.html`
- Shared styling and scripting: `assets/site.css`, `assets/site.js`, `assets/premium.css`

**Confirmed from source:**
- All six resource-library pages include a mobile viewport declaration, StudyDesk logo, three resource tabs, search, an `All Units` filter, and a unit-wise table.
- The resource tables use a horizontally scrollable wrapper on narrow screens rather than forcing the whole page wider.
- Notes tables include a coverage column; Q&A and IMPORTANTs omit that column.
- Resource rows do not contain fake PDF download links. Until real PDFs are uploaded, the PDF column clearly says the resource is not published.
- The resource pages share a common underlying structure, but their page-specific CSS/markup is still duplicated.
- The theme script injects common navigation and a dark-mode control. This needs real-device interaction testing; source inspection alone cannot confirm the rendered result.

**Issues to resolve before M1 acceptance:**
1. Review the rendered header and mobile menu on every page; several pages have different original header markup and may show duplicate or crowded navigation.
2. Check 320px–430px screen widths, especially resource tables, tabs, filter controls, and footer spacing.
3. Check light/dark mode on all six resource pages, including table headers, row hover states, buttons, and the page background.
4. Review the subject directory's older card/header styling against the approved homepage design.
5. Check every navigation link and interactive control, including search, unit filters, tabs, saved-question actions, and theme persistence.
6. Review keyboard focus, accessible labels, contrast, and touch target sizes.
7. Confirm no horizontal overflow outside the intentionally scrollable resource tables.

**Deployment verification:** GitHub Actions completed successfully for the latest navigation/footer commit `8e6005d8` (run 84), dark-mode toggle commit `4c897979` (run 83), and tracker commit `a80ed558` (run 79). This confirms workflow success, not full visual acceptance.

**Next action:** Complete a focused mobile navigation and responsive-layout correction pass, then ask for Android review before declaring M1 complete.


## Product information architecture — user-approved page requirements (1 January 2027)

The handwritten StudyDesk page list is now the required product sitemap. The crossed-out third entry is treated as cancelled and is not included.

### Primary navigation and page hierarchy

1. **Home**
   - Main landing page with clear entry points to branches, resources, learning tools and platform information.
2. **Branches**
   - List available diploma/engineering branches.
   - Selecting a branch opens its available semesters.
3. **Semesters**
   - Display semesters available within the selected branch.
   - Selecting a semester opens its subject directory.
4. **Subjects**
   - List subjects for the selected branch and semester.
   - Each subject page provides its syllabus and subject-specific learning resources.
5. **Study Notes**
   - Browse notes by branch → semester → subject → unit/chapter.
   - Search and filter resources; open or download only genuinely published files.
6. **Question Bank**
   - Search and filter questions by branch, semester, subject, unit and marks.
   - Provide model answers where published; support practice and saved questions.
7. **Question Paper Repository**
   - Organise previous/model question papers by branch, semester, subject and exam/session.
   - Show paper metadata and only working view/download actions.
8. **GTU Syllabus**
   - Browse the prescribed syllabus by branch, semester and subject.
   - Provide official syllabus references/files with course code and applicable scheme/version.
9. **Virtual Labs (VLabs)**
   - Provide practical, interactive browser-based learning experiments.
   - Each lab should include objectives, instructions, safe simulation, expected observations and completion state.
10. **Tutorials**
    - Structured step-by-step lessons organised by subject and topic, with examples and practice.
11. **Videos**
    - Curated topic-wise educational video library with title, subject, duration/source and accessible playback.
12. **About Us**
    - Explain StudyDesk, its purpose, NanoSoft relationship, editorial approach and transparency.
13. **Contact**
    - Provide a usable contact form or clearly listed support channel, validation, success/error states and privacy notice.
14. **E-books**
    - Browse digital books by subject/category with author, description, format and lawful access/view/download details.

### Navigation grouping (to avoid an overcrowded phone header)

- **Home**
- **Academics**: Branches → Semesters → Subjects → GTU Syllabus
- **Study Resources**: Study Notes, Question Bank, Question Paper Repository, E-books
- **Learn**: Virtual Labs, Tutorials, Videos
- **About**: About Us, Contact

On mobile, use a clear menu/drawer with these same labelled groups. Do not hide important destinations behind unexplained icons or duplicate links.

### Cross-page requirements

- Keep the selected branch, semester and subject context visible in breadcrumbs and page headings.
- Use consistent search/filter patterns, page titles, empty states and resource cards/tables.
- Add a clear path back up the hierarchy (subject → semester → branch).
- Do not display dead links, placeholder downloads or content as published when it is not available.
- Distinguish official GTU syllabus/papers from StudyDesk-created notes, practice questions and tutorials.
- Build responsive, touch-friendly pages for Android first; desktop layouts must remain usable too.
- Add authentication, student progress, admin publishing and other backend-dependent functions in later milestones, not as fake front-end controls.

### Implementation sequence

1. Refactor the shared header/navigation to match the sitemap and work on small screens.
2. Build the Branches → Semesters → Subjects hierarchy and breadcrumbs.
3. Standardise subject pages and the Study Notes / Question Bank / Question Paper / Syllabus resource experience.
4. Build E-books, Tutorials, Videos and Virtual Labs as distinct, searchable libraries.
5. Complete About Us and Contact.
6. Add backend publishing, student accounts and advanced features only after the core page flows are stable.

**Status:** Sitemap and functional expectations recorded. Individual pages and their complete functionality are not yet implemented or accepted. The next development task is the shared navigation and academic hierarchy, followed by page-by-page implementation and Android verification.


## Student accounts and individual profiles — product requirement (1 January 2027)

Student accounts are a core platform feature, not merely a later cosmetic profile page. The platform must support an individual, private learning space for each registered student.

### Student-facing account experience

- **Create account / Sign in / Sign out:** secure authentication, clear validation, password reset and email verification.
- **My Profile:** display name, verified email and optional academic details such as branch, semester and preferred subjects. Collect only information needed to operate the service; do not request home address, date of birth or phone number without a clear, justified need.
- **My Dashboard:** personalised welcome, selected academic pathway, recently opened resources, saved resources, study progress and useful next steps.
- **My Learning:** bookmarks, completed units/topics, revision progress and learning history.
- **My Question Bank:** saved questions, practice attempts and results when those features are implemented.
- **Preferences:** theme and notification preferences, with clear controls.
- **Account settings:** edit profile, change/reset password, sign out and request account deletion.

### Privacy and access rules

- Browsing public learning resources should remain possible without creating an account.
- Sign-in is required only for features that need personal persistence or identity, such as cloud bookmarks, synced progress and personal history.
- Each student must only be able to read and change their own private profile and learning records.
- Authentication credentials must be handled by a trusted authentication provider; never store plain-text passwords.
- Enforce access control in the backend/database security rules, not only by hiding UI elements.
- Do not put private student data, credentials, API secrets or privileged admin keys in client-side JavaScript or the public repository.
- Provide a clear privacy notice, data minimisation, secure sign-out and an account deletion process.
- Admin privileges must be separate from ordinary student accounts and must never be granted by a user-editable profile field.

### Proposed technical direction (to be validated before implementation)

Use Firebase Authentication for identity and Cloud Firestore for per-user profile and learning data, subject to confirming the Firebase project, configuration, security rules, privacy requirements and ongoing costs. The static GitHub Pages site can remain the public front end initially, but private data must be accessed only through authenticated, rules-protected services. A static front-end-only login mockup is not an acceptable account implementation.

Suggested data separation:
- `users/{uid}`: minimum profile and preferences for that authenticated UID.
- `users/{uid}/bookmarks/{resourceId}`: that user's saved resources.
- `users/{uid}/progress/{itemId}`: that user's learning progress.
- `users/{uid}/activity/{activityId}`: limited, useful recent activity with a retention policy.
- Question attempts/results stored under the authenticated user's namespace when that feature is built.

These are proposed logical collections, not deployed database structures. Security rules and schema must be reviewed before any real student data is collected.

### Updated milestone placement

- **M1:** Global navigation, page hierarchy, responsive foundation and public pages.
- **M2:** Academic resource libraries and verified resource publishing.
- **M3:** Practice and examination tools.
- **M4:** Student accounts, individual profiles and personalised dashboard. Account requirements and privacy boundaries are included in architecture planning from the beginning so earlier pages can integrate cleanly.
- **M5 onward:** Admin/content management, study tools, AI assistant, community, notifications, monetisation and expansion.

**Account experience decision:** Accounts will be optional for browsing. Students can create an account when they want personal features and cross-device synchronisation. No real authentication or collection of student data is enabled yet.


## M1 implementation update — shared global navigation (1 January 2027)

Implemented a reusable navigation component and connected it to all 14 current HTML pages:
- `assets/navigation.js` — builds the shared page-aware navigation, accessible mobile menu, dropdown groups, theme toggle and account entry.
- `assets/premium.css` — responsive styling for desktop navigation and the small-screen mobile drawer/dropdowns.
- All existing homepage, subject, resource and utility pages now load the shared navigation script.

Navigation groups now reflect the agreed sitemap:
- Home
- Academics: Branches, Semesters, Subjects, GTU Syllabus
- Study Resources: Study Notes, Question Bank, Question Paper Repository, E-books
- Learn: Virtual Labs, Tutorials, Videos
- About: About Us, Contact

**Honest implementation boundary:** Branches, Semesters, Question Paper Repository, GTU Syllabus, E-books, VLabs, Tutorials, Videos and Contact are marked “Coming soon” in the menu until their real pages and functionality are built. They are not represented as working links. The Account entry is also marked “Coming soon”; no authentication is active yet. Existing resource pages remain reachable through their existing routes and their content has not been replaced by placeholders.

**Commits:**
- `18a8a265` — shared navigation script.
- `76df6116` — shared navigation styles.
- Navigation script included on all 14 existing pages (some deployment runs were cancelled by newer pushes; the latest push must be checked).

**Next M1 tasks:**
1. Verify the final deployment and inspect the shared navigation on Android at 320px–430px.
2. Check menu open/close, dropdowns, theme persistence, page-aware active states and all existing page interactions.
3. Build the actual Branches → Semesters → Subjects hierarchy and breadcrumb flow.
4. Implement the missing sitemap pages one by one; do not remove or orphan existing resource pages.
5. Collect user visual feedback before marking M1 accepted.

**Student account architecture:** Account/profile requirements remain scheduled for M4. The navigation shows a clearly labelled “Coming soon” account entry only; no student data is collected and no sign-in simulation is presented.


## M1 — Academic hierarchy foundation added (1 January 2027)

Created two mobile-first pages:
- `branches.html`: searchable branch directory; Computer Engineering is the initial pilot branch.
- `semesters.html`: searchable semester directory; Semester 3 is available and the other semesters are clearly marked coming soon.

Connected the Academics navigation dropdown to the new Branches and Semesters pages. Existing `subjects.html` remains the Computer Engineering Semester 3 subject directory, preserving the existing subject/resource routes.

Shared directory styling was added to `assets/premium.css`.

**Commits:** `6a46a389` (branches page), `71250d58` (semesters page), `19c64913` (directory styling), `73b83cc8` (navigation links).

**Limitations / next tasks:**
- The current subject directory is still the existing Semester 3 pilot and is not yet a dynamic branch/semester-driven directory.
- Add breadcrumb/context consistency and query-aware routing when more branches and semesters are introduced.
- Verify navigation, search, light/dark theme and page rendering on Android after the latest deployment succeeds.
- Do not mark the hierarchy complete until these flows are tested end to end.


## Android screenshot review — academic directory styling correction (1 January 2027)

User supplied Android screenshots of `branches.html` and `semesters.html`. The pages were rendering as largely unstyled text: the cards, spacing, typography, and directory layout were not being applied as intended.

**Correction committed:**
- Added dedicated stylesheet `assets/directory.css` with complete mobile-first styling, card layouts, spacing, typography, search controls, footer and dark-mode variants.
- Linked the stylesheet from both `branches.html` and `semesters.html`, with a version query string to reduce stale browser-cache issues.
- Kept the shared global navigation and existing page content.

Commits:
- `6d71e36d` — dedicated directory stylesheet.
- `7517421b` — link stylesheet on Branches.
- `a0a67133` — link stylesheet on Semesters.

**Deployment:** GitHub Actions run `53156891695` (run 114) was pending at the time of this tracker update. Do not treat the fix as live until the run completes successfully.

**Android re-test required:** Reopen both directory pages after successful deployment. If the browser still shows the old layout, refresh the page once to load the versioned stylesheet. Confirm card layout, typography, spacing, mobile search, and dark mode before proceeding.


## Semester directory refinement (1 January 2027)

Updated `semesters.html` based on Android review:
- Removed the semester search field; the six fixed semester choices do not need search.
- Reordered the semester cards numerically: Semester 1, 2, 3, 4, 5, 6.
- Kept Semester 3 as the only currently available pilot and retained the clear coming-soon labels for the others.
- Removed the now-unneeded search/filter script and empty-results message.
- Bumped the directory stylesheet query version to reduce stale mobile browser cache.

Commit: `c6f96dfc`.

Deployment must be verified before treating the change as live.


## Homepage audience and personalisation update — 1 January 2027

**Decision:** StudyDesk's homepage must welcome learners across branches, semesters, subjects and institutions as the platform expands. It must not imply that every visitor is a Computer Engineering Semester 3 student.

**Implemented:**
- Replaced Semester 3-specific homepage headline and messaging with inclusive, learner-centred content.
- Removed fixed Semester 3 subject cards and fixed subject-count statistics from the homepage.
- Added a general learning-path section explaining Branch → Semester → Subjects.
- Added discovery cards for practice, study notes and academic browsing.
- Added an optional local profile-personalisation hook: if a studydesk-profile preference object exists in browser localStorage, the homepage can display the learner's name, branch and semester. This is a preparatory local-only hook, not account authentication or cloud profile storage.
- Kept the shared design system and responsive layout.

**Commits:**
- Homepage content and structure: af15d4e38e7a9fd49e25f46a0837f50b889495fa
- Homepage responsive styling: 27984ecc6fbc80f5e99c3522adb370a1798f094c

**Not yet implemented:** Real user accounts, profile editor, cross-device personalisation, dynamic branch/semester/subject data, and backend profile storage. These remain part of the planned account/dashboard and academic expansion milestones.

**Verification:** Source changes committed. GitHub Actions deployment and Android visual review still need verification.


## Homepage feature-first layout update — 1 January 2027

**Decision:** The homepage should clearly present the platform's offerings (Study Resources, Question Bank, Academic Explorer, Virtual Labs, Video Library, Tutorials, Question Papers, GTU Syllabus and E-books). It should not lead with an Explore Subjects CTA or a single-branch/semester subject listing.

**Implemented:**
- Replaced the homepage's learning-path-first section with a feature catalogue.
- Added feature cards for all planned platform offerings. Existing features link to their available pages; features not yet built are clearly labelled Coming Soon and are not fake links.
- Removed Explore Subjects CTAs from the homepage hero/header and replaced them with Explore StudyDesk/Explore Features anchors.
- Updated the homepage call-to-action copy and the Why StudyDesk link.
- Reorganised the footer into Platform, Learn and StudyDesk groups, removing the Semester 3-specific column.
- Added responsive feature-grid and footer styling for phone and tablet widths.

**Commits:** Homepage `848167f`; styles `0c178c3`.

**Verification:** Source committed. Deployment and Android visual review are pending. Confirm that the global navigation script does not introduce a duplicate homepage navigation or an Explore Subjects button after page load.


## Navigation menu and search-first resource pages — 1 January 2027

**Implemented:**
- Improved the shared responsive menu button with a clear Menu/Close label, recognisable icon, larger touch target, high-contrast navy/gold styling and visible keyboard focus.
- Study Notes page now starts with an empty results area and guidance. Results appear only after the visitor searches or selects a subject/unit filter. Query-string preset filters continue to work.
- Question Bank now starts with an empty results area and guidance. Results appear only after the visitor searches or selects subject/unit/marks filters. Query-string preset filters continue to work.
- Empty-state messaging distinguishes the initial state from a search with no matches.

**Commits:** navigation `4049836`; notes `823e777`; question bank `5604162`; shared styling `6390c18`.

**Verification:** Navigation and notes deployments completed successfully. Question Bank workflow was still in progress at the last check; shared CSS has no workflow run associated with its commit yet. Final cross-page and Android verification remain pending.


## Academic directory next step — subject directory refresh (1 January 2027)

**Implemented:**
- Rebuilt `subjects.html` using the shared StudyDesk directory design and shared navigation, replacing its older standalone header and inline navigation.
- Added a consistent academic breadcrumb and a clear Computer Engineering / Semester 3 context for the current pilot pathway.
- Added six subject cards with concise descriptions and direct links to their existing subject resource pages.
- Added subject search and a no-results state.
- Added a graceful unavailable-pathway state when an unsupported branch query is supplied, rather than silently showing Computer Engineering subjects.
- Updated the Semester 3 card to pass branch and semester context into the subject directory.
- Confirmed that all six linked subject resource HTML files exist in the repository.

**Commits:** `subjects.html` `eb48baf`; semester route `b835533`.

**Next:** Review branch/semester query handling and convert the pilot directory into data-driven branch → semester → subject routing as additional branches and semesters are added. Then begin the resource-library consolidation and actual PDF production/upload workflow.

**Verification:** Source committed; GitHub Actions deployment and Android review are still required before marking this step complete.


## FOS chapter structure correction — 2 January 2027

**Issue:** The FOS subject resource page showed five broad unit rows, so individual chapters/topics were not visible.

**Implemented:**
- Expanded the FOS resource catalogue into five named units and individual chapter/topic entries (34 total).
- Notes, Q&A and IMPORTANTs now each have chapter-level rows generated from the same unit/chapter structure.
- Unit filter and search match unit names, chapter titles and descriptions.
- Notes retain a short coverage description; Q&A and IMPORTANTs use chapter titles without an extra content column.
- PDF actions remain unavailable until real PDF files are created and uploaded; no fake download links added.

**Commit:** `1bc7a1b`.

**Important verification note:** The chapter list is a structured working outline based on the topics currently present in the FOS resource page and the previously discussed course topics. It must be checked line-by-line against the current official GTU DI03000041 syllabus before being labelled the definitive syllabus chapter list. Deployment and Android testing remain pending.


## FOS renderer correction — 2 January 2027

**User-reported issue:** The previous chapter data update did not visibly change the FOS page. Inspection found that the JavaScript renderer declaration contained a literal escaped newline (`\\nfunction render()`) rather than a real line break, preventing the script from parsing and rendering the chapter rows.

**Fix:** Replaced the escaped sequence with a real newline and corrected the displayed chapter count to 33. The existing chapter/unit data and Notes, Q&A and IMPORTANTs chapter-wise rendering are retained.

**Commit:** `ef027ee`.

**Verification:** Source inspection confirms the malformed escaped newline is absent. GitHub Actions deployment and live Android verification are pending.


## FOS unit-wise format alignment — 2 January 2027

**User clarification:** FOS should use the same unit-wise layout as the other subject resource pages, not individual chapter/topic rows.

**Implemented:** Replaced the nested chapter data with exactly five unit entries. Notes, Q&A and IMPORTANTs each show one resource row per unit, matching the Data Structures, RDBMS, Computer Networks, Digital Electronics and RWPD resource-page structure. Unit contents remain in the Notes coverage column; the Q&A and IMPORTANTs tables do not add a contents column. Search and unit filtering remain available. Removed the chapter-count badge and updated the page copy to describe unit-wise resources.

**Commit:** `5e03487`.

**Verification:** Source inspection confirms five top-level unit entries and no nested chapter arrays. GitHub Actions deployment and live Android visual verification are pending.


## Standard resource table headings across all subjects — 2 January 2027

**Implemented:** Standardised the resource table headings on all six subject resource pages. Every page now uses `UNIT`, `RESOURCE / UNIT`, and `PDF`; the Notes tab additionally uses `DESCRIPTION / COVERAGE`. Q&A and IMPORTANTs retain no content/description column, as previously requested. FOS already had the correct headings and was left unchanged.

**Commits:** DS `22341cb`; RDBMS `77cc686`; CN `a7dc090`; DEF `6a3df70`; RWPD `81d6604`; FOS unchanged.

**Verification:** Source inspection confirms matching headings on all six subject resource pages. Deployment and Android review pending.


## FOS syllabus alignment — 2 January 2027

**Source checked:** Gujarat Technological University official DI03000041 syllabus, effective academic year 2024–25. The course content is organised into five units: (1) Introduction of Operating System; (2) Concepts of Process; (3) Memory Management; (4) Files System; (5) Unix/Linux Operating System. Official syllabus: https://s3-ap-southeast-1.amazonaws.com/gtusitecirculars/Syallbus/DI03000041.pdf.

**Implemented:** Updated the five FOS unit descriptions in `fos-resources.html` to match the official syllabus terminology and coverage. Removed unsupported additions from the earlier draft. The page remains unit-wise with one row per unit in Notes, Q&A and IMPORTANTs. Unit II StudyDesk PDF drafts exist in the file library but are not yet published as public repository downloads. The remaining units' PDFs still need to be prepared.

**Commit:** `f395e78`.

**Verification:** Source data was re-fetched and checked against the official syllabus. GitHub Pages deployment and mobile visual testing remain pending.


## FOS Unit II PDF production audit — 2 January 2027

**Existing StudyDesk PDFs located and materialized for review:**
- `FOS_Unit_2_Detailed_Notes.pdf` — 5 pages, approximately 9,608 extracted text characters.
- `FOS_Unit_2_Question_Bank_Model_Answers.pdf` — 4 pages, approximately 8,679 extracted text characters.
- `FOS_Unit_2_Important_Questions.pdf` — 3 pages, approximately 3,006 extracted text characters.

**Audit:** All three files have StudyDesk/NanoSoft branding, the correct course code DI03000041, and Unit II identification. They are original StudyDesk files, distinct from the Leaf Drive Academy reference material. The three PDFs are ready for content/layout review, but must not be described as published website downloads yet. The repository's PDF rows remain in the unpublished state until the binary files are added to the repository and the live links are verified.

**Next action:** Review the three PDFs on Android, then publish the approved binary PDFs to the repository and replace the Unit II placeholder states in all three FOS resource tabs with working links. After that, prepare Unit I and proceed unit by unit.


## M2 content-quality update — FOS Unit II expanded document drafts (2 January 2027)

Prepared a revised set of Unit II drafts in response to the requested higher content standard. These are review drafts and are **not yet published to the website**.

- **Detailed Notes:** 8 pages. Expanded explanations of program/process/thread, process states, PCB, scheduling criteria, FCFS/SJF/Round Robin, schedulers, context switching, synchronisation, race condition, critical section and deadlock. Includes labelled process-state, PCB, queue and Gantt-chart figures, comparison tables, formulas and a worked FCFS example.
- **Question Bank & Model Answers:** 6 pages. Thirteen questions with structured answers, definitions, numbered explanations, comparison tables, process/PCB figures and a worked FCFS calculation.
- **Important Questions:** 3 pages. Unit II questions grouped into Very Important, Important and Additional Practice, plus diagram/numerical practice and a revision checklist.

**Branding requirement applied:** every page has a pale StudyDesk open-book mark and StudyDesk wordmark watermark, with a StudyDesk / A NanoSoft Product running header and unit/course footer. The watermark was checked on a rendered page to ensure it remains light enough not to obstruct the text.

**Quality boundary:** These drafts cover the Unit II topics represented in the existing StudyDesk draft materials. Before publication, verify each topic against the current official GTU syllabus and teacher guidance, proofread all calculations/figures, and obtain the user's Android PDF review.

**Pending before publication:**
1. User review of the three PDFs on Android.
2. Incorporate any content, layout or branding corrections.
3. Upload the approved binary PDFs to the repository using a binary-capable Git operation.
4. Update the Unit II rows on `fos-resources.html` with real View/Download links only after upload.
5. Verify the GitHub Actions deployment and test all three links on the live page.

**Draft files created (not committed to the repository):**
- `StudyDesk_FOS_Unit_II_Detailed_Notes_Expanded_final.pdf`
- `StudyDesk_FOS_Unit_II_Question_Bank_Model_Answers_Expanded_final.pdf`
- `StudyDesk_FOS_Unit_II_Important_Questions_Expanded_final.pdf`

**Status:** M2 has started with content preparation; website publication remains pending.
