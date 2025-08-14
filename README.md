# AI Tool Template - Ship Daily 🚀

This is the master template for building and shipping AI tools in under 2 hours. Clone, configure, deploy, profit.

## 🎯 What You Get

- **Pre-built UI**: Clean, Apple-inspired interface that just works
- **AI Integration**: Claude/GPT ready with one env variable
- **Monetization**: Gumroad/LemonSqueezy integration built-in
- **Analytics**: Usage tracking with Supabase
- **SEO Optimized**: Meta tags, OG images, sitemap ready
- **Mobile Responsive**: Works perfectly on all devices

## 🚀 Quick Start (< 5 minutes)

> **First time?** See [SETUP.md](SETUP.md) for one-time configuration.

1. **Clone & Setup**
```bash
git clone https://github.com/yourusername/ai-tool-template my-new-tool
cd my-new-tool
cp ~/ai-tools-master.env .env  # Copy your master env file
npm install
```

2. **Configure Your Tool**
Edit `src/config/tool-config.ts`:
```typescript
export const TOOL_CONFIG = {
  name: "Your Tool Name",
  tagline: "Your Compelling Tagline",
  price: 29,
  // ... rest is optional
}
```

3. **Add Your AI Logic**
Edit `src/lib/prompts.ts`:
```typescript
export const SYSTEM_PROMPT = `
[Paste your CustomGPT prompt here]
`;
```

4. **Deploy**
```bash
npm run dev  # Test locally
git push vercel main  # Deploy
```

## 📁 Project Structure

```
src/
├── app/              # Next.js app directory
│   ├── page.tsx     # Landing page
│   └── api/         # API routes
├── components/      # Reusable components
│   ├── ToolInterface.tsx
│   ├── PaymentButton.tsx
│   └── CopyButton.tsx
├── lib/             # Core logic
│   ├── llm.ts       # AI integration
│   ├── prompts.ts   # Your tool's brain
│   └── supabase.ts  # Analytics
└── config/
    └── tool-config.ts  # One file to rule them all
```

## 🛠 Core Components

### ToolInterface
The main UI component. Handles:
- Text input with character limit
- Free usage tracking
- Output display with copy buttons
- Paywall after X uses

### PaymentButton
Gumroad/LemonSqueezy integration:
- One-click checkout
- Overlay or redirect
- Automatic "paid" status

### API Route
Located at `/api/optimize`:
- Validates input
- Calls AI (Claude/GPT)
- Tracks usage
- Returns formatted outputs

## 💰 Monetization

1. **Create product on Gumroad/LemonSqueezy**
2. **Add link to `.env`**
3. **Set price in config**
4. **Users get 3 free tries, then paywall**

## 📊 Built-in Analytics

Every tool automatically tracks:
- Total uses
- Unique users
- Popular inputs
- Conversion rates
- Revenue (with webhooks)

## 🚢 Deployment Options

### Vercel (Recommended)
```bash
vercel --prod
```

### Lovable
```bash
git remote add lovable https://git.lovable.dev/your-tool
git push lovable main
```

### Netlify
```bash
netlify deploy --prod
```

## 📋 Launch Checklist

See `LAUNCH_CHECKLIST.md` for the complete step-by-step guide.

## 🎨 Customization

### Essential (Required)
- Tool name & tagline
- System prompt
- Price point

### Optional (If Time)
- Colors & fonts
- Logo
- Examples
- Custom features

## 🔧 Environment Variables

```env
# AI (choose one)
ANTHROPIC_API_KEY=sk-ant-...
OPENAI_API_KEY=sk-...

# Analytics
NEXT_PUBLIC_SUPABASE_URL=https://...
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...

# Payment
NEXT_PUBLIC_GUMROAD_LINK=https://gumroad.com/l/...

# Tool Config
NEXT_PUBLIC_TOOL_NAME="Your Tool"
NEXT_PUBLIC_TAGLINE="Your Tagline"
```

## 📈 Success Metrics

- **Setup Time**: < 5 minutes
- **Customization**: < 30 minutes  
- **Total Time to Deploy**: < 2 hours
- **Time to First Sale**: < 24 hours

## 🤝 Contributing

This is a template meant to be cloned, not contributed to. Fork it and make it your own!

## 📝 License

MIT - Use this to build and sell your own tools!

---

Built with ❤️ for shipping fast. Remember: Done is better than perfect. Ship daily! 🚢