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
