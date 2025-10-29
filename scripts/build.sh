#!/bin/bash

# Build script for the React application

set -e

echo "🚀 Starting build process..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ to continue."
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. Current version: $(node -v)"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Install dependencies
echo "📦 Installing dependencies..."
yarn install

# Run linting
echo "🔍 Running linter..."
yarn run lint

# Run type checking
echo "🔧 Running type check..."
yarn run build --help > /dev/null 2>&1 && echo "Type checking is included in build process"

# Skip tests for now (no test scripts configured)
echo "🧪 Skipping tests (no test scripts configured)..."

# Build the application
echo "🏗️ Building application..."
yarn run build

echo "✅ Build completed successfully!"
echo "📁 Build artifacts are in the 'dist' directory"
