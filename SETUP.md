# 🚀 AI Tool Template - Setup Guide

## One-Time Setup (5 minutes)

### 1. Setup Master Environment File
Run this once to create a reusable `.env` file:

```bash
cd ai-tool-template
./scripts/setup-master-env.sh
```

This creates `~/ai-tools-master.env` with all your keys.

### 2. Fill Out Your Keys
Edit `~/ai-tools-master.env` with:

```bash
# Required
ANTHROPIC_API_KEY=sk-ant-api03-your-real-key

# Optional but recommended
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_GUMROAD_LINK=https://gumroad.com/l/your-store
```

## Daily Workflow (30 seconds per tool)

### Create New Tool
```bash
# 1. Clone template
git clone template-repo my-new-tool
cd my-new-tool

# 2. Copy your master env
cp ~/ai-tools-master.env .env

# 3. Configure tool (edit 2 files)
# - src/config/tool-config.ts (name, price, examples)
# - src/lib/prompts.ts (AI logic)

# 4. Test & Deploy
npm install
npm run dev  # Test at localhost:3000
vercel --prod  # Deploy
```

### Update .env for Each Tool
Only edit these in `.env`:
```bash
NEXT_PUBLIC_TOOL_NAME="Your Tool Name"
NEXT_PUBLIC_TAGLINE="Your Tagline"
```

Everything else stays the same! 🎯

## Get Your API Keys

### Anthropic (Recommended)
1. Go to [console.anthropic.com](https://console.anthropic.com/)
2. Create account → API Keys → Create Key
3. Copy: `sk-ant-api03-...`

### Supabase (Analytics)
1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Create project → Settings → API
3. Copy URL and anon key

### Gumroad (Payments)
1. Create account at [gumroad.com](https://gumroad.com/)
2. Create product → Copy product URL
3. Use format: `https://gumroad.com/l/your-product-id`

## Security Best Practices

✅ **DO:**
- Keep `~/ai-tools-master.env` secure
- Add `.env` to `.gitignore` (already done)
- Use environment variables in deployment
- Rotate keys periodically

❌ **DON'T:**
- Commit API keys to git
- Share your master env file
- Hardcode keys in source code
- Use production keys in development

## Troubleshooting

**"AI service not configured"**
→ Check your API key is correctly set in `.env`

**"Failed to generate output"**  
→ Verify you have credits/quota on your AI provider

**Supabase errors**
→ Analytics are optional - tool works without them

---

**You're all set!** One master env file → unlimited AI tools 🚢