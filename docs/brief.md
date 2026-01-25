# Project Brief: Mobile Expense Tracker (working title)

## Introduction
This Project Brief for the Mobile Expense Tracker captures the core problem, target users, proposed solution, and MVP scope to align stakeholders and guide PRD creation.

## Executive Summary
- **Product concept:** Mobile expense tracker for personal cashflow
- **Primary problem:** Need a single place to track income, assets, expenses, and organize spending via categories/pockets
- **Target market:** Individual (self-use)
- **Key value proposition:** All-in-one, flexible cashflow tracking across income, assets, and expenses in one mobile app

## Problem Statement
Tracking personal cashflow across income, assets, and expenses is fragmented. Today it requires juggling multiple tools or manual notes, which makes it hard to maintain consistent categories/pockets and understand the full financial picture. The impact is reduced visibility into true cash position, slower decisions about spending, and higher chance of missed or misclassified transactions. Existing solutions often focus on one slice (e.g., expenses only) or enforce rigid categories that do not match the user's real workflows, leaving gaps for asset tracking and custom pockets. Solving this now matters because daily financial decisions depend on accurate, up-to-date cashflow awareness.

## Proposed Solution
A mobile-first personal finance tracker that consolidates income, assets, and expenses into a single, customizable cashflow system. The app emphasizes lightweight daily logging with flexible categories/pockets, and offers basic summaries on a separate screen for optional trend review. This approach succeeds by removing tool fragmentation, keeping daily tracking low-friction, and adding just-enough analytics without rigid templates.

## Target Users

### Primary User Segment: Individual Self-Tracker
- **Profile:** Single individual managing personal finances on mobile
- **Current behaviors/workflows:** Uses manual notes or multiple tools to log income, assets, and expenses
- **Needs/pain points:** Unified view of cashflow, flexible categories/pockets, low-friction daily tracking
- **Goals:** Stay on top of true cash position and review trends when needed

## Goals & Success Metrics

### Business Objectives
- Establish a reliable personal cashflow tracking habit
- Maintain a single source of truth for income, assets, and expenses
- Enable quick visibility into current cash position

### User Success Metrics
- Daily logging completed within a few minutes
- Consistent use of categories/pockets without friction
- Ability to review summaries when desired

### Key Performance Indicators (KPIs)
- **Logging consistency:** Number of days with at least one entry per week
- **Coverage:** % of income/assets/expenses recorded
- **Review engagement:** Frequency of visiting the summary menu item

## MVP Scope

### Core Features (Must Have)
- **Income tracking:** Log income entries with amounts, dates, and notes to capture inflows
- **Asset tracking:** Record assets and their values to reflect overall cash position
- **Expense tracking:** Log expenses with amounts, dates, and optional notes
- **Categories/pockets:** Create and manage custom categories/pockets to organize spending
- **Summary screen (menu item):** Optional view for basic summaries and trend review

### Out of Scope for MVP
- Automatic bank sync/import
- Advanced analytics or forecasting
- Shared/family accounts
- Complex budgeting workflows

### MVP Success Criteria
The MVP is successful when daily logging is consistently easy, all cashflow components (income, assets, expenses) are captured in one place, and optional summaries are available via a separate menu item for trend review.

## Post-MVP Vision

### Phase 2 Features
Add optional advanced analytics, budget planning tools, and automation such as data import or bank sync.

### Long-term Vision
A personal finance hub that provides deeper insights, personalized guidance, and a complete history of financial activity while remaining simple to use.

### Expansion Opportunities
- Multi-user or shared household tracking
- Goal-based savings planning
- Integrations with banks or budgeting tools

## Technical Considerations

### Platform Requirements
- **Target Platforms:** Mobile (iOS, Android)
- **Browser/OS Support:** iOS/Android versions TBD
- **Performance Requirements:** Fast entry flow; quick load for summary screen

### Technology Preferences
- **Frontend:** TBD
- **Backend:** TBD
- **Database:** TBD
- **Hosting/Infrastructure:** TBD

### Architecture Considerations
- **Repository Structure:** TBD
- **Service Architecture:** TBD
- **Integration Requirements:** None for MVP
- **Security/Compliance:** Basic data protection for personal finance data

## Constraints & Assumptions

### Constraints
- **Budget:** TBD (assumed minimal/solo build unless specified)
- **Timeline:** TBD
- **Resources:** Solo developer (assumed)
- **Technical:** No external integrations for MVP

### Key Assumptions
- The primary user is a single individual (self-use)
- Manual entry is acceptable for daily logging
- Summaries are optional and accessed via a separate menu item
- MVP focuses on core tracking over advanced analytics

## Risks & Open Questions

### Key Risks
- **Tracking fatigue:** Daily manual logging may drop over time without strong UX cues
- **Data inconsistency:** Custom categories/pockets could become messy without light structure
- **Scope creep:** Adding analytics or automation too early could derail MVP focus

### Open Questions
- What is the minimum set of fields per entry (amount, date, note, category, pocket)?
- Should assets be tracked as a list with values or as balance entries?
- Do you want multi-currency support?

### Areas Needing Further Research
- Best lightweight UX patterns for fast daily logging
- Minimal analytics/summaries that still feel valuable

## Appendices
_No appendices added yet (no research findings or stakeholder input provided)._

## Next Steps

### Immediate Actions
1. Answer open questions on entry fields, asset modeling, and currency support
2. Decide on minimal UX flow for daily logging
3. Confirm tech stack preferences if any

### PM Handoff
This Project Brief provides the full context for Mobile Expense Tracker. Please start in 'PRD Generation Mode', review the brief thoroughly to work with the user to create the PRD section by section as the template indicates, asking for any necessary clarification or suggesting improvements.
