## Plan: AI Spend Audit SaaS Implementation

Build a polished SaaS application that helps users audit their AI tool spending, identify inefficiencies, and capture leads for potential sales. The app will collect user AI subscriptions, run deterministic audit logic, generate personalized AI summaries, and provide shareable results pages.

**Steps**

### Phase 1: Project Setup & Dependencies
1. Install required dependencies: Supabase client, Zod, React Hook Form, Resend, Anthropic SDK
2. Set up environment variables for APIs (Supabase, Anthropic, Resend)
3. Configure shadcn/ui for consistent UI components
4. Update landing page to match product spec (hero, supported tools, how it works, example savings)

### Phase 2: Core Data & Engines
1. Create pricing engine in `lib/pricing.ts` with official pricing data from PRICING_DATA.md
2. Implement audit engine in `lib/audit.ts` with deterministic logic for recommendations
3. Set up Supabase database schema (audits, leads tables)
4. Create AI summary engine in `lib/ai-summary.ts` with Anthropic API integration and fallback

### Phase 3: Forms & Input System
1. Build spend form component with team info and dynamic tool entries
2. Implement form validation using Zod and React Hook Form
3. Add localStorage persistence for form data
4. Create form submission handler to trigger audit

### Phase 4: Results & Sharing System
1. Build results page component with savings hero, per-tool breakdown, and AI summary
2. Implement shareable URL system with public result pages (sanitized data)
3. Add Open Graph metadata for social sharing previews
4. Create lead capture form with conditional CTAs based on savings amount

### Phase 5: Backend Integration & Email
1. Integrate Supabase for storing audits and leads
2. Implement email system using Resend for audit confirmations
3. Add abuse protection (honeypot or rate limiting)
4. Set up analytics tracking (optional)

### Phase 6: Testing & Polish
1. Write 5+ audit engine unit tests
2. Add end-to-end tests for critical flows
3. Implement CI/CD with GitHub Actions (lint + test)
4. Polish UI/UX for premium feel, especially results page

**Relevant files**
- `app/page.tsx` — Update landing page to conversion-focused design
- `app/spend/page.tsx` — New spend form page
- `app/result/[id]/page.tsx` — New results page with dynamic routing
- `lib/pricing.ts` — Pricing data structure
- `lib/audit.ts` — Audit logic and recommendations
- `lib/ai-summary.ts` — AI summary generation
- `components/` — Reusable UI components (forms, cards, etc.)
- `types/` — TypeScript interfaces for data structures
- `docs/PRICING_DATA.md` — Documented pricing sources

**Verification**
1. Run `npm run dev` and test landing page conversion flow
2. Submit spend form and verify audit calculations match expected savings
3. Check results page renders correctly with AI summary and shareable URL
4. Test lead capture form submission saves to Supabase
5. Verify email confirmation sent via Resend
6. Run test suite: `npm test` (aim for 5 audit engine tests passing)
7. Test shareable URLs are public and sanitized

**Decisions**
- Use Supabase for database (simple, scalable for SaaS)
- Anthropic API for AI summaries (reliable, good for text generation)
- Resend for email (developer-friendly, good deliverability)
- shadcn/ui for components (consistent, accessible design system)
- Next.js App Router for routing and server components
- LocalStorage for form persistence (simple, no backend required)
- Honeypot for abuse protection (minimal implementation)

**Further Considerations**
1. Should we include analytics from the start, or add it later?
2. Any specific design preferences for the UI (colors, fonts beyond Tailwind defaults)?
3. Do you have API keys ready for Supabase, Anthropic, and Resend, or should we set up placeholders?