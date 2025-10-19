# ALGO HUNT - Design Guidelines

## Design Approach
**Selected Approach:** Gamified Utility Design with reference to modern quiz platforms (Kahoot, Quizlet) and competitive coding interfaces (LeetCode, HackerRank)

**Justification:** This is a timed coding competition quiz requiring clear readability, quick decision-making, and gamification elements. The design must balance competitive energy with functional clarity.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Brand Blue: 220 100% 50% (main actions, headers, primary buttons)
- Deep Blue: 220 90% 40% (hover states, emphasis)
- Electric Blue: 210 100% 60% (accents, power card highlights)

**Neutrals:**
- Pure White: 0 0% 100% (backgrounds, card surfaces)
- Light Gray: 220 15% 96% (secondary backgrounds)
- Medium Gray: 220 10% 65% (borders, disabled states)
- Dark Gray: 220 20% 25% (text, headings)

**Feedback Colors:**
- Success Green: 142 76% 45% (correct answers)
- Error Red: 0 84% 60% (wrong answers, timer warning)
- Warning Amber: 38 92% 50% (timer alerts)

### B. Typography

**Font Families:**
- Primary: 'Inter' from Google Fonts (UI, body text, quiz content)
- Display: 'Space Grotesk' from Google Fonts (headings, brand text)
- Monospace: 'JetBrains Mono' (register numbers, timer, scores)

**Type Scale:**
- Hero/Page Titles: text-5xl font-bold (Space Grotesk)
- Section Headings: text-3xl font-semibold (Space Grotesk)
- Question Text: text-xl font-medium leading-relaxed (Inter)
- Body/Options: text-base font-normal (Inter)
- Timer/Stats: text-2xl font-mono tracking-wider (JetBrains Mono)
- Small Text: text-sm (Inter)

### C. Layout System

**Spacing Units:** Use Tailwind spacing of 2, 3, 4, 6, 8, 12, 16, 20 for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: space-y-8 to space-y-12
- Card gaps: gap-4 to gap-6
- Button padding: px-8 py-3

**Grid Structure:**
- Login page: Centered single column max-w-md
- Quiz page: Two-column on desktop (question area + sidebar with timer/cards), single column mobile
- Results page: Centered content max-w-2xl

### D. Component Library

**Primary Button:**
- Background: Brand Blue with white text
- Shape: Rounded-xl (very rounded corners)
- Size: Large touch targets (px-8 py-4)
- Shadow: Soft drop shadow (shadow-lg)
- Hover: Slight scale and deeper blue

**Power Card Buttons:**
- Individual card design for each type
- Icon + label combination
- Glow effect when available (ring-4 with blue tint)
- Grayscale + reduced opacity when used
- Subtle pulse animation when available
- Size: Square/rounded cards (w-24 h-24 or larger)

**Quiz Option Buttons:**
- Full-width rectangular cards
- Border-2 with hover state
- Left-aligned text with option letter (A, B, C, D)
- Ample padding (p-6)
- Active state: Blue border + light blue background
- Selected state: Blue fill + white text

**Timer Display:**
- Prominent circular or rectangular card
- Large monospace numerals
- Color transitions: Blue → Amber (< 5 min) → Red (< 2 min)
- Subtle pulse when time is critical

**Question Card:**
- Clean white background
- Generous padding (p-8 to p-10)
- Rounded-2xl corners
- Subtle shadow for depth
- Question number badge in top-left

**Login Form:**
- Clean input fields with border-2
- Focus state: Blue ring (ring-4)
- Labels above inputs
- Large submit button
- Ample whitespace

### E. Interactions & States

**Power Card Usage:**
- Click → gentle shake animation + glow fade
- Used state → grayscale filter + opacity-50
- Tooltip on hover showing card description

**Answer Selection:**
- Smooth border color transition
- Light background tint on hover
- Bold border + filled background when selected
- Check/X icon reveal on submission

**Page Transitions:**
- Smooth fade-in for new pages
- Slide animation for question navigation

**Timer Effects:**
- Subtle scale pulse at time thresholds
- Color transition smoothly

## Special Design Features

### Power Card Designs
**Hint Card (🧠):**
- Purple gradient accent (270 80% 60%)
- Brain or lightbulb icon
- Label: "HINT"

**Swap Card (🔁):**
- Orange gradient accent (30 90% 55%)
- Shuffle/swap arrows icon
- Label: "SWAP"

**Double Points Card (✖️):**
- Gold gradient accent (45 95% 55%)
- 2x multiplier icon
- Label: "DOUBLE"

### Login Page
- Centered vertical layout
- ALGO HUNT logo/title at top (large, Space Grotesk)
- Event subtitle "RECODEX Coding Competition"
- Clean form with floating labels
- Blue gradient background or subtle geometric pattern
- "Start Quiz" button with forward arrow icon

### Quiz Page Layout
**Desktop (2-column):**
- Left: Question card (60% width)
- Right: Sidebar with stacked timer card + power cards grid

**Mobile:**
- Stacked: Timer → Power Cards → Question → Options

### Results Page
- Large score display (circular progress ring or bold number)
- Trophy/medal icon based on performance
- Breakdown: Correct answers, cards used, time taken
- Thank you message
- Subtle confetti animation for high scores

## Images
No hero images required - this is a functional quiz application. Use icon illustrations for:
- Power card icons (brain, arrows, 2x symbol)
- Trophy/achievement icons on results
- Optional: Subtle background pattern/gradient on login page

**Critical Elements:**
- Timer must be immediately visible and prominent
- Power cards should feel valuable and special (glowing, distinct)
- Question text must be highly readable (proper line-height, spacing)
- Options must be easy to scan and select quickly
- All interactions should feel responsive and immediate
- Mobile layout must stack logically without cramping