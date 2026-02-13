#!/bin/bash

# Hostinger Pages Export Script
# Creates a ZIP file with the production build and source code

set -e

echo "🚀 Starting Hostinger Pages export..."

# Navigate to frontend directory
cd "$(dirname "$0")/.."

# Build the production site
echo "📦 Building production site..."
npm run build

# Create export directory
EXPORT_DIR="hostinger-export"
rm -rf "$EXPORT_DIR"
mkdir -p "$EXPORT_DIR"

echo "📁 Copying files..."

# Copy production build (this is what gets uploaded to Hostinger)
cp -r dist "$EXPORT_DIR/"

# Copy source code for reference
mkdir -p "$EXPORT_DIR/source"
cp -r src "$EXPORT_DIR/source/"
cp package.json "$EXPORT_DIR/source/"
cp vite.config.ts "$EXPORT_DIR/source/" 2>/dev/null || true
cp tailwind.config.js "$EXPORT_DIR/source/"
cp tsconfig.json "$EXPORT_DIR/source/" 2>/dev/null || true

# Copy documentation
cp README.md "$EXPORT_DIR/"
cp HOSTINGER_PAGES_EXPORT.md "$EXPORT_DIR/"

# Copy backend folder for reference (if exists)
if [ -d "../backend" ]; then
  cp -r ../backend "$EXPORT_DIR/backend"
fi

# Create deployment instructions
cat > "$EXPORT_DIR/DEPLOY_INSTRUCTIONS.txt" << 'EOF'
HOSTINGER PAGES DEPLOYMENT INSTRUCTIONS
========================================

WHAT TO UPLOAD:
Upload the contents of the "dist" folder to Hostinger Pages.

STEPS:
1. Log in to your Hostinger account
2. Navigate to Hostinger Pages
3. Create a new static site project
4. Upload ALL files from the "dist" folder:
   - index.html
   - env.json
   - assets/ (entire folder)

IMPORTANT:
- Upload the CONTENTS of the "dist" folder, not the folder itself
- The index.html file should be at the root level
- Do not upload the "source" or "backend" folders (they are for reference only)

VERIFICATION:
After upload, visit your Hostinger Pages URL and verify:
✓ Calculator loads correctly
✓ All questions work
✓ Recommendations display
✓ Ad slots appear
✓ Mobile responsive

For detailed instructions, see HOSTINGER_PAGES_EXPORT.md

Need help? Check README.md or contact support.
EOF

# Create ZIP file
ZIP_NAME="hosting-calculator-hostinger.zip"
echo "🗜️  Creating ZIP file..."
rm -f "$ZIP_NAME"

# Use zip if available, otherwise use tar
if command -v zip &> /dev/null; then
  zip -r "$ZIP_NAME" "$EXPORT_DIR"
else
  tar -czf "${ZIP_NAME%.zip}.tar.gz" "$EXPORT_DIR"
  echo "⚠️  'zip' not found, created .tar.gz instead"
fi

# Cleanup
rm -rf "$EXPORT_DIR"

echo "✅ Export complete!"
echo ""
echo "📦 Package created: $ZIP_NAME"
echo ""
echo "📋 Next steps:"
echo "   1. Extract the ZIP file"
echo "   2. Upload the contents of the 'dist' folder to Hostinger Pages"
echo "   3. See DEPLOY_INSTRUCTIONS.txt for detailed steps"
echo ""
echo "🌐 The 'dist' folder contains your production-ready static site"
echo "📚 The 'source' folder contains your source code for reference"
echo ""
