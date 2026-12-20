# SettleUp

A Splitwise-style group expense splitter and settlement tracker. Pitch: "Split group bills in seconds, then clear every debt with the fewest payments."

## Stack and how to run

- **backend/**: Spring Boot 4, Maven, Java 21, H2 in-memory, Spring Data JPA, Validation, Lombok. Base package `com.example.Split` (packages: controller, service, repository, entity, dto, exception, config).
  - Run: `cd backend && ./mvnw spring-boot:run` (Windows: `mvnw.cmd spring-boot:run`). Serves on http://localhost:8080, API under `/api`.
  - H2 console: http://localhost:8080/h2-console (`jdbc:h2:mem:settleup`, user `sa`, empty password).
- **frontend/**: React + Vite (JavaScript), react-router-dom, axios, framer-motion, lucide-react, Tailwind CSS v4 via `@tailwindcss/vite`.
  - Run: `cd frontend && npm install && npm run dev`. Serves on http://localhost:5173.
  - Build check: `npm run build`.

## Rules

- One feature at a time. Only edit files for the feature currently being worked on.
- Never edit `App.jsx`, `Navbar` or `Footer` after the skeleton is in place.
- Reuse the shared components in `frontend/src/components/ui` instead of writing new one-off ones.
- All money uses `BigDecimal` with scale 2 and `RoundingMode.HALF_UP`.
- Never store balances. Always calculate them from expenses, splits and settlements.
- Never run git commands. The user commits.
- Follow the design direction below for every UI change.

## Design direction

Look and feel: a modern fintech product (think Stripe, Linear and Splitwise, polished and calm, not a school project).

- **Palette**: deep navy for dark surfaces (#0B1220 and #111A2E), emerald as the primary brand color (#10B981, with a full 50-900 scale), indigo as the accent (#6366F1), slate neutrals, soft off-white page background (#F6F8FB). Money owed TO the user is emerald, money the user OWES is rose (#F43F5E), settled/zero is slate. Define all colors as design tokens in a Tailwind v4 `@theme` block in `src/index.css`.
- **Typography**: "Plus Jakarta Sans" for headings and "Inter" for body, loaded from Google Fonts. A clear scale: large bold hero headline with tight tracking, medium section titles, small muted captions. Use tabular numbers for all money.
- **Surfaces**: white rounded-2xl cards with a 1px slate-200 border and a very soft layered shadow; hover lifts the card by 2px with a slightly stronger shadow. Use glass effects (backdrop-blur with translucent white) for the sticky navbar and floating elements.
- **Backgrounds**: the landing hero has a dark navy gradient with 2 or 3 blurred emerald and indigo glow blobs that drift slowly (framer-motion or CSS keyframes), plus a subtle dot-grid pattern. App pages use the soft off-white background with a faint gradient at the top.
- **Motion** (framer-motion): staggered fade-and-rise entrances for lists and cards, animated page transitions, spring-based button taps, an animated tab underline using layoutId, number count-up animation for money totals, and animated modal and toast entrances. Respect prefers-reduced-motion.
- **Imagery**: use real photographs from images.unsplash.com (friends dining together, a group trip, a shared apartment, a city street; use stable image URLs with `?auto=format&fit=crop&w=1200&q=80`) with a gradient fallback on error and `loading="lazy"`. Also draw a few custom inline SVG illustrations (for example for empty states and a "split the bill" hero graphic) so the app still looks good offline.
- **Premium details**: consistent 8px spacing, rounded-xl inputs with a visible focus ring in emerald, icon buttons with tooltips (title), skeleton loaders that match the real layout, friendly empty states with an illustration and a clear call to action, toast messages for every success and error, avatar chips with gradient backgrounds generated from the name, status badges, a responsive layout from 360px phones to wide desktops, and good contrast and focus states for accessibility.

## Data model

No login or users table: members are just names inside a group.

- `Group(id, name)`
- `Member(id, groupId, name)`
- `Expense(id, groupId, description, amount, paidById, splitType EQUAL/EXACT/PERCENT, createdAt)`
- `ExpenseSplit(id, expenseId, memberId, share)`
- `Settlement(id, groupId, fromId, toId, amount, createdAt)`

## Business rules

- **Net balance per member** = total paid - total of their shares + settlements they paid - settlements they received. Positive means the group owes them; negative means they owe.
- **EQUAL**: split the amount evenly at scale 2; give any leftover paisa to the first participant.
- **EXACT**: participant values are amounts and must add up to the total.
- **PERCENT**: participant values are percentages and must add up to 100.
- Any violation returns `400` with `{"message": "..."}`.

## API contract (base `/api`)

| Method | Path | Body / Response |
|---|---|---|
| GET | `/health` | `{"status":"UP"}` |
| POST, GET | `/groups` | body `{name}` |
| POST | `/groups/{id}/members` | body `{name}` |
| POST, GET | `/groups/{id}/expenses` | body `{description, amount, paidById, splitType, participants:[{memberId, value}]}` (value = exact amount for EXACT, percent for PERCENT, ignored for EQUAL) |
| GET | `/groups/{id}/balances` | `[{memberId, name, paid, owes, net}]` |
| GET | `/groups/{id}/simplify` | `[{fromId, fromName, toId, toName, amount}]`, greedy: match the biggest debtor with the biggest creditor until all are zero |
| POST, GET | `/groups/{id}/settlements` | body `{fromId, toId, amount}` |

Errors are always JSON `{"message": "..."}`: 400 for validation and `BadRequestException`, 404 for `NotFoundException`.
