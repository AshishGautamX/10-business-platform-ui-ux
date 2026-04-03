# Zorvyn Assignment Plan

## Final Direction
This plan is now aligned to Ashish's chosen direction:

- Persona: a broader, more useful young-professional persona instead of only salaried or only freelance
- Tone: playful and energetic
- Visual rule: no gradients
- Signature feature: habit challenge
- Brand: new product name
- Submission priority: product thinking first
- Format: responsive product story
- Personal touch: typography

## Working Product Name
`Pace`

Why this name:
- short and memorable
- fits the idea of pacing your money, not obsessing over it
- works for salary users, freelancers, and mixed-income users
- feels modern without sounding too serious or too childish

Backup names if we want alternatives later:
- `Nudge`
- `Lilt`
- `Tally Up`

## Chosen User Persona
Recommended final persona:

`Early-career young professionals with mixed money rhythms.`

This includes:
- first-job salaried users
- freelancers with variable months
- users balancing salary plus side gigs
- people who are financially independent for the first time but still building habits

Why this is stronger than a single persona:
- it feels more current and realistic
- it avoids a narrow or generic case study
- it supports richer product thinking
- it lets the app solve a broader behavior problem: inconsistency, not just budgeting

## Problem Framing
Young professionals do not just need to track money. They need help building repeatable habits around spending, saving, and planning across weeks that never feel the same.

Most finance apps are:
- too technical
- too transaction-heavy
- too passive after setup

`Pace` should feel like a product that gives users small, timely, behavior-based nudges so they can improve their money habits without feeling judged or overwhelmed.

## Core Product Concept
`Pace` is a responsive personal finance product that turns money management into small weekly actions instead of one big stressful dashboard.

Core promise:
`Understand your money by improving your habits one week at a time.`

This is the product-thinking angle that should lead the whole submission:
- overview helps users see where they stand
- insights explain what is happening
- goals show what they are moving toward
- habit challenges help them change behavior in a practical way

## Signature Feature
### Money Missions
This replaces the current `FloScore` direction.

Core idea:
Instead of giving users one abstract wellness score, the app gives them one or more weekly missions based on their actual behavior patterns.

Examples:
- `No-cab weekday`
- `2 home-cooked dinners`
- `Weekend spend cap`
- `Save 10% of side income`
- `Log every small impulse buy for 3 days`

Why this is a better feature for the assignment:
- more original than a score
- more actionable than a graph
- easier to explain in a case study
- stronger UX reasoning because it connects insight to behavior
- shows product thinking, not only styling

Why it fits the existing codebase:
- current goals page already has a weekly challenge block
- current insights page already identifies patterns
- current home screen already has room for a featured module
- the current `FloScore` route can be repurposed into a dedicated `Money Missions` page

## Product Narrative
The product story should become:

1. `See your financial state`
2. `Understand your spending patterns`
3. `Get one practical habit mission`
4. `Track progress during the week`
5. `Connect better habits to real goals`

This creates a clearer and more memorable experience than a normal finance dashboard.

## Why This Submission Can Stand Out
The novelty should not come from complexity. It should come from the way the product connects insight and action.

That means the standout idea is:
`Finance guidance that turns patterns into weekly missions.`

This is stronger than:
- another expense tracker
- another finance score
- another generic savings goal UI

## Responsive Direction
The project should no longer feel like only a mobile mockup. It should feel like a modern responsive product.

Recommended responsive behavior:

### Desktop / laptop
- top navigation or left rail
- wider hero area on home
- two-column overview sections
- larger insights charts
- challenge card gets stronger prominence
- goal and insight cards can sit in grids

### Tablet
- stacked but roomy layouts
- two-column sections where helpful
- challenge and goal cards stay prominent

### Mobile
- keep the existing app-style flow
- retain simplified navigation
- preserve strong card hierarchy

Key rule:
The structure should adapt, but the product story must stay the same across breakpoints.

## Visual Direction
### Mood
Playful and energetic, but not childish.

### Important rule
No gradients anywhere in the refreshed visual system.

### Recommended style system
- bold typography-led hierarchy
- flat color blocks
- crisp spacing
- minimal shadows
- strong cards with visible shape and contrast
- occasional playful graphic accents such as stripes, dots, underlines, or framed labels

### Recommended color direction
Move away from default indigo fintech.

Suggested palette direction:
- Ink: near-black for typography and structure
- Cream: warm page background
- Tomato or Vermilion: primary action color
- Teal or Mint: success / progress / calm balance
- Butter yellow: challenge highlights
- Soft gray: surfaces and dividers

This gives us energy without gradients and feels more distinctive than the current UI.

## Typography Direction
Typography should be the most recognizable personal-touch layer in this project.

Recommended type approach:
- Heading font: `Space Grotesk`
- Body font: `Manrope`

How typography should carry the design:
- oversized screen headings
- compact uppercase labels for modules
- strong numeric emphasis for money values
- playful but disciplined use of type scale
- clearer contrast between headings, labels, and helper text

Typography should do some of the visual work that gradients and flashy decoration are currently doing.

## Information Architecture Direction
The IA should reinforce action, not just browsing.

Recommended top-level sections:
- Overview
- Activity
- Goals
- Missions
- Insights
- Profile

Key structural shift:
`Missions` should become a primary destination, not just a card on the goals page.

## Page-by-Page Update Plan

### 1. Onboarding
Current issue:
It feels like a standard fintech welcome flow and is still closely tied to the old `Flo` concept.

Update plan:
- rename all product references to `Pace`
- remove generic finance copy
- introduce the habit-based product promise early
- make earning setup feel inclusive of mixed-income users
- frame budget setup as a starting rhythm, not a rigid formula

New purpose:
Show that `Pace` understands irregular real life and helps users improve week by week.

Possible copy direction:
- `Money management that moves at your pace`
- `Build money habits that actually stick`
- `For salary months, freelance months, and everything in between`

### 2. Home
Current issue:
It is visually solid, but still behaves like a typical dashboard.

Update plan:
- make the hero area focus on current weekly direction
- surface the active mission much earlier
- keep balance and spend overview, but reduce their dominance
- add one strong "what to do next" block
- replace generic quick actions with more product-relevant actions

Recommended hero content:
- this week's active mission
- safe to spend this week
- progress toward current goal
- one short behavior insight

### 3. Transactions
Current issue:
Readable, but still only list-based and functional.

Update plan:
- add context tags like `planned`, `unplanned`, `essential`, `social`, or `small impulse`
- let transaction details support reflection
- connect activity back to missions where relevant

Example:
If a weekend-spend mission is active, related transactions can show whether they helped or hurt progress.

### 4. Goals
Current issue:
Strong baseline, but the challenge system is still secondary.

Update plan:
- keep savings goals
- connect goals to weekly habit wins
- show how missions contribute to progress
- make goals feel aspirational but practical

Possible goal framing:
- `Emergency cushion`
- `Move-out buffer`
- `Travel fund`
- `Laptop upgrade`

### 5. Missions
Current issue:
The current `FloScore` screen is the biggest originality gap.

Update plan:
- repurpose this screen into `Money Missions`
- remove score-ring logic from the concept
- show why the mission was suggested
- show mission progress clearly
- show expected payoff if completed
- include one or two alternate missions for user choice

Recommended content blocks:
- active mission
- why this mission matters
- progress tracker
- expected savings / behavior impact
- streak or completion history
- next suggested missions

This should become the signature screen in the assignment.

### 6. Insights
Current issue:
Useful charts, but still analytics-first.

Update plan:
- make insights explain patterns in plain language
- connect each insight to a possible mission
- reduce chart-only storytelling
- keep enough visuals to feel polished, but prioritize meaning

Example insight structure:
- `Pattern`
- `Why it matters`
- `Suggested mission`

### 7. Profile
Current issue:
Supportive page only, not a differentiator.

Update plan:
- keep it light
- use it to show personalization settings
- include preferences around mission style, reminders, and challenge cadence

## Product-Thinking Notes for the Submission
This assignment should be presented as a behavior-change product, not just a finance tracker.

In the final presentation, every major design choice should answer one of these:
- What user confusion does this solve?
- What action does this encourage?
- Why is this better than a static dashboard?
- How does this reduce intimidation?

## Recommended Core Flow to Present
Best user flow to showcase:

`Insight -> Mission -> Progress -> Goal impact`

Example flow:
1. User sees that weekend food spending keeps spiking
2. Product recommends a `Weekend Spend Cap` mission
3. User accepts mission and sees a weekly tracker
4. Transactions update progress during the week
5. Savings gained are tied to their active goal

This is the strongest flow for the assignment because it shows:
- problem identification
- interaction thinking
- product reasoning
- continuity across screens

## File-Level Update Plan
These are the main files that will need concept and UI updates next:

- `src/app/pages/OnboardingWelcome.tsx`
- `src/app/pages/OnboardingFeatures.tsx`
- `src/app/pages/OnboardingPersona.tsx`
- `src/app/pages/OnboardingSetup.tsx`
- `src/app/pages/Home.tsx`
- `src/app/pages/Transactions.tsx`
- `src/app/pages/Goals.tsx`
- `src/app/pages/FloScore.tsx`
- `src/app/pages/Insights.tsx`
- `src/app/pages/Profile.tsx`
- `src/app/components/BottomNav.tsx`
- `src/app/components/MobileLayout.tsx`
- `src/styles/theme.css`
- `src/styles/fonts.css`

## Implementation Order
1. Rename the product and rewrite product copy
2. Define the new typography and flat color system
3. Repurpose `FloScore` into `Missions`
4. Update home to surface missions and stronger next-step guidance
5. Connect insights to missions
6. Connect transactions to behavioral tags
7. Rework goals so missions visibly support them
8. Adjust onboarding to support the new concept
9. Convert layout and navigation toward a stronger responsive story
10. Clean encoding, labels, and realism across the app

## Final Creative Direction Summary
`Pace` should feel like a finance product for people whose lives are not tidy yet.

It should say:
- you do not need to be perfect
- you do need better money habits
- the app will help with practical weekly actions

The submission should look:
- energetic
- typographically confident
- flat and modern
- more original than a template fintech app

The submission should communicate:
- strong product thinking
- a clear behavior-change model
- a unique feature with real value
- a visual style that clearly feels like your own

## Assumption Made
I chose `Pace` as the working product name so the plan can move forward concretely. If you want, I can keep the whole direction and swap only the name in the next pass.
