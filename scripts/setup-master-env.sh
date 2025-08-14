#!/bin/bash

# =============================================================================
# Setup Master .env File
# =============================================================================
# This creates a master .env file you can reuse across all AI tools

MASTER_ENV="$HOME/ai-tools-master.env"

echo "🔧 Setting up master .env file..."
echo "📁 Location: $MASTER_ENV"

# Check if file already exists
if [ -f "$MASTER_ENV" ]; then
    read -p "Master .env already exists. Overwrite? (y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Cancelled. Edit $MASTER_ENV manually if needed."
        exit 0
    fi
fi

# Copy template to home directory
cp .env.master "$MASTER_ENV"

echo "✅ Master .env created at: $MASTER_ENV"
echo ""
echo "📝 Next steps:"
echo "1. Edit $MASTER_ENV with your real API keys"
echo "2. For each new tool, run: cp ~/ai-tools-master.env .env"
echo ""
echo "🔑 You'll need:"
echo "- Anthropic API key (https://console.anthropic.com/)"
echo "- OpenAI API key (https://platform.openai.com/api-keys)"
echo "- Supabase project (https://supabase.com/dashboard)"
echo "- Gumroad account (https://gumroad.com/)"
echo ""
echo "💡 Tip: Keep your master file secure and never commit it to git!"