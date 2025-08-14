#!/bin/bash

# Quick script to create a new tool from template
# Usage: ./new-tool.sh "Tool Name"

TOOL_NAME=$1
TOOL_DIR=$(echo "$TOOL_NAME" | tr '[:upper:]' '[:lower:]' | tr ' ' '-')

if [ -z "$TOOL_NAME" ]; then
    echo "Usage: ./new-tool.sh \"Tool Name\""
    exit 1
fi

echo "🚀 Creating new tool: $TOOL_NAME"
echo "📁 Directory: $TOOL_DIR"

# Clone template
git clone . ../$TOOL_DIR
cd ../$TOOL_DIR

# Remove git history
rm -rf .git
git init

# Update package.json with tool name
sed -i '' "s/ai-tool-template/$TOOL_DIR/g" package.json

# Create .env from example
cp .env.example .env

echo "✅ Tool created successfully!"
echo ""
echo "Next steps:"
echo "1. cd ../$TOOL_DIR"
echo "2. Edit src/config/tool-config.ts"
echo "3. Add your prompt to src/lib/prompts.ts"
echo "4. npm install && npm run dev"
echo ""
echo "Happy shipping! 🚢"