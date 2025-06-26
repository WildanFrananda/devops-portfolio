#!/bin/bash
# deploy.sh

set -e

IMAGE_TAG=${1:-latest}
PROJECT_DIR="/home/lanang/the-lanangs"

echo "🚀 Starting deployment of The Lanangs..."
echo "📦 Image tag: $IMAGE_TAG"

cd $PROJECT_DIR

REGISTRY_URL="registry.gitlab.com"
IMAGE_NAME="registry.gitlab.com/stt-terpadu-nurul-fikri/devops/242/lanang-ogah-mundur/final-project"

# Login to registry
echo "🔐 Logging into Docker registry..."
docker login $REGISTRY_URL -u $REGISTRY_USER -p $REGISTRY_TOKEN

# Pull new image
echo "📥 Pulling latest image..."
docker pull $IMAGE_NAME:$IMAGE_TAG

# Update image tag in docker-compose
echo "🔄 Updating docker-compose configuration..."
sed -i "s|image: $IMAGE_NAME:.*|image: $IMAGE_NAME:$IMAGE_TAG|g" docker-compose.prod.yml

# Stop current containers
echo "⏹️ Stopping current containers..."
docker-compose -f docker-compose.prod.yml down

# Start with new image
echo "▶️ Starting containers with new image..."
docker-compose -f docker-compose.prod.yml up -d

# Wait for application to start
echo "⏳ Waiting for application to start..."
sleep 30

# Health check
echo "🏥 Performing health check..."
if curl -f http://localhost:3000 &>/dev/null; then
    echo "✅ Deployment successful!"
    echo "🌐 Application is running on https://franbytelabs.biz.id"
    
    # Clean up old images
    echo "🧹 Cleaning up old images..."
    docker image prune -f
else
    echo "❌ Health check failed!"
    echo "🔄 Rolling back..."
    docker-compose -f docker-compose.prod.yml down
    docker-compose -f docker-compose.prod.yml up -d
    exit 1
fi

echo "🎉 Deployment completed successfully!"