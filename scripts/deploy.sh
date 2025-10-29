#!/bin/bash

# Deployment script for the React application

set -e

echo "🚀 Starting deployment process..."

# Check if required environment variables are set
if [ -z "$DEPLOY_TARGET" ]; then
    echo "❌ DEPLOY_TARGET environment variable is not set"
    echo "Available targets: vercel, netlify, aws-s3, docker"
    exit 1
fi

# Build the application
echo "🏗️ Building application..."
npm run build

case $DEPLOY_TARGET in
    "vercel")
        echo "🚀 Deploying to Vercel..."
        if command -v vercel &> /dev/null; then
            vercel --prod
        else
            echo "❌ Vercel CLI is not installed. Please install it first: npm i -g vercel"
            exit 1
        fi
        ;;
    "netlify")
        echo "🚀 Deploying to Netlify..."
        if command -v netlify &> /dev/null; then
            netlify deploy --prod --dir=dist
        else
            echo "❌ Netlify CLI is not installed. Please install it first: npm i -g netlify-cli"
            exit 1
        fi
        ;;
    "aws-s3")
        echo "🚀 Deploying to AWS S3..."
        if command -v aws &> /dev/null; then
            aws s3 sync dist/ s3://$S3_BUCKET_NAME --delete
            aws s3 website s3://$S3_BUCKET_NAME --index-document index.html --error-document index.html
        else
            echo "❌ AWS CLI is not installed. Please install it first"
            exit 1
        fi
        ;;
    "docker")
        echo "🚀 Building Docker image..."
        if command -v docker &> /dev/null; then
            docker build -t react-app .
            docker run -p 3000:3000 react-app
        else
            echo "❌ Docker is not installed. Please install it first"
            exit 1
        fi
        ;;
    *)
        echo "❌ Unknown deployment target: $DEPLOY_TARGET"
        echo "Available targets: vercel, netlify, aws-s3, docker"
        exit 1
        ;;
esac

echo "✅ Deployment completed successfully!"
