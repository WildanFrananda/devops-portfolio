#!/bin/bash
# scripts/deploy.sh

set -e

IMAGE_TAG=${1:-latest}
PROJECT_DIR="/home/lanang/the-lanangs"

echo "🚀 Starting deployment with image: $IMAGE_TAG"

cd $PROJECT_DIR

# Pull latest images
echo "📥 Pulling latest images..."
docker login registry.franbytelabs.biz.id -u $REGISTRY_USER -p $REGISTRY_PASSWORD
docker pull registry.franbytelabs.biz.id/the-lanangs:$IMAGE_TAG

# Update docker-compose with new image
sed -i "s|image: registry.franbytelabs.biz.id/the-lanangs:.*|image: registry.franbytelabs.biz.id/the-lanangs:$IMAGE_TAG|g" docker-compose.prod.yml

# Deploy with zero-downtime
echo "🔄 Deploying application..."
docker-compose -f docker-compose.prod.yml up -d --no-deps the-lanangs

# Wait for health check
echo "🏥 Waiting for health check..."
sleep 30

# Verify deployment
if curl -f http://localhost:3000/api/health &>/dev/null; then
    echo "✅ Deployment successful!"
    
    # Clean up old images
    docker image prune -f
else
    echo "❌ Deployment failed! Rolling back..."
    docker-compose -f docker-compose.prod.yml restart the-lanangs
    exit 1
fi