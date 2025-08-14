export const TOOL_CONFIG = {
  // Identity
  name: process.env.NEXT_PUBLIC_TOOL_NAME || "ToolName",
  tagline: process.env.NEXT_PUBLIC_TAGLINE || "Your AI-powered assistant",
  description: "Transform your workflow with AI-powered optimization",
  
  // Monetization
  price: 19,
  currency: "USD",
  gumroadLink: process.env.NEXT_PUBLIC_GUMROAD_LINK || "",
  lemonSqueezyLink: process.env.NEXT_PUBLIC_LEMONSQUEEZY_LINK || "",
  freeUses: 3,
  
  // Styling
  primaryColor: "#4F46E5",
  secondaryColor: "#F3F4F6",
  accentColor: "#10B981",
  fontFamily: "Inter",
  
  // AI Configuration
  apiModel: process.env.NEXT_PUBLIC_AI_MODEL || "claude-3-5-sonnet-20241022",
  maxInputLength: 2000,
  outputCount: 3,
  temperature: 0.7,
  
  // Features
  features: {
    copyToClipboard: true,
    downloadResults: false,
    historyTracking: true,
    darkMode: false,
  },
  
  // Examples (for landing page)
  examples: [
    {
      input: "Example input text here",
      outputs: [
        "Example output variation 1",
        "Example output variation 2",
        "Example output variation 3"
      ]
    }
  ],
  
  // SEO
  seo: {
    keywords: ["AI tool", "productivity", "automation"],
    ogImage: "/og-image.png",
  }
}