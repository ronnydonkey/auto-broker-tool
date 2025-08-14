# Launch Checklist for [TOOL_NAME]

## Pre-Launch (Day Before)
- [ ] CustomGPT prompt tested and ready
- [ ] Tool name and tagline decided
- [ ] Domain purchased (optional)
- [ ] Supabase project created

## Morning - Build Phase (2 hours)

### 1. Setup (15 min)
- [ ] Clone template: `git clone https://github.com/yourusername/ai-tool-template new-tool-name`
- [ ] Remove git history: `cd new-tool-name && rm -rf .git && git init`
- [ ] Install dependencies: `npm install`
- [ ] Copy `.env.example` to `.env`

### 2. Configuration (30 min)
- [ ] Update `src/config/tool-config.ts`:
  - [ ] Tool name and tagline
  - [ ] Price point
  - [ ] AI model preference
  - [ ] Examples for landing page
- [ ] Add system prompt to `src/lib/prompts.ts`
- [ ] Customize prompt parsing logic if needed

### 3. Environment Setup (15 min)
- [ ] Add API keys to `.env`:
  - [ ] ANTHROPIC_API_KEY or OPENAI_API_KEY
  - [ ] NEXT_PUBLIC_SUPABASE_URL
  - [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
  - [ ] NEXT_PUBLIC_GA_ID (optional)

### 4. Branding (15 min)
- [ ] Update colors in `tool-config.ts`
- [ ] Add logo to `public/logo.svg`
- [ ] Create OG image: `public/og-image.png` (1200x630)

### 5. Testing (30 min)
- [ ] Run locally: `npm run dev`
- [ ] Test with 5 different inputs
- [ ] Verify output quality
- [ ] Test character limit
- [ ] Test copy buttons
- [ ] Check mobile responsiveness

### 6. Deploy (15 min)
- [ ] Deploy to Vercel/Lovable/Netlify
- [ ] Verify production deployment
- [ ] Test live URL

## Afternoon - Monetization (1 hour)

### 1. Create Product (30 min)
- [ ] Create Gumroad/LemonSqueezy product
- [ ] Set price (recommended: $19-49)
- [ ] Write compelling description
- [ ] Add 3-5 benefit bullets
- [ ] Upload product screenshot

### 2. Integration (15 min)
- [ ] Add payment link to `.env`
- [ ] Test purchase flow
- [ ] Verify overlay/redirect works
- [ ] Test "paid user" flag

### 3. Analytics (15 min)
- [ ] Set up Google Analytics
- [ ] Verify events tracking:
  - [ ] Page views
  - [ ] Generate button clicks
  - [ ] Copy button usage
  - [ ] Payment button clicks

## Evening - Distribution (1 hour)

### 1. Launch Content (20 min)
- [ ] Write Twitter/X thread:
  ```
  Just shipped [TOOL_NAME] 🚀
  
  [What it does in one sentence]
  
  Perfect for [target audience] who want to [benefit].
  
  🎯 [Feature 1]
  ⚡ [Feature 2]
  🔥 [Feature 3]
  
  Try it free: [URL]
  ```
- [ ] Create demo video/GIF
- [ ] Take 3 screenshots

### 2. Submit to Directories (30 min)
- [ ] Product Hunt (schedule for next Tuesday)
- [ ] Submit to AI tool directories:
  - [ ] There's An AI For That
  - [ ] AI Tool Directory
  - [ ] Future Tools
  - [ ] AI Tools Club
- [ ] Post in relevant subreddits:
  - [ ] r/InternetIsBeautiful
  - [ ] r/webdev (if dev-focused)
  - [ ] r/Entrepreneur
  - [ ] Tool-specific subreddits

### 3. Direct Outreach (10 min)
- [ ] DM 5 potential users
- [ ] Post in 2 relevant Discord/Slack communities
- [ ] Email your list (if applicable)

## Post-Launch Checklist

### Same Day
- [ ] Monitor for critical bugs
- [ ] Respond to early feedback
- [ ] Thank early supporters
- [ ] Fix only breaking issues

### Next Day
- [ ] Check analytics:
  - [ ] Total visits
  - [ ] Conversion rate
  - [ ] Most common inputs
- [ ] Document lessons learned
- [ ] Update SHIP_LOG.md
- [ ] Plan next tool

## Success Metrics
- [ ] Time to deploy: < 2 hours
- [ ] First 24h visitors: > 100
- [ ] Free trial conversion: > 5%
- [ ] First sale: < 24 hours

## Emergency Fixes Only
If something breaks:
1. Check error logs in Vercel/deployment platform
2. Test the specific user flow
3. Deploy fix immediately
4. No feature additions on launch day!

---

Remember: Ship fast, fix later. Perfect is the enemy of shipped. 🚢