#!/bin/bash
# scripts/deploy.sh

set -e

IMAGE_TAG=${1:-latest}
PROJECT_DIR="/home/lanang/the-lanangs"
IMAGE_NAME="registry.gitlab.com/stt-terpadu-nurul-fikri/devops/242/lanang-ogah-mundur/final-project"

echo "🚀 Starting deployment..."
cd $PROJECT_DIR

if [ -f .env ]; then
  export $(cat .env | sed 's/#.*//g' | xargs)
fi

echo "🔐 Login to GitLab Registry..."
docker login registry.gitlab.com -u $REGISTRY_USER -p $REGISTRY_TOKEN

echo "📥 Pulling image $IMAGE_NAME:$IMAGE_TAG..."
docker pull $IMAGE_NAME:$IMAGE_TAG

echo "🔄 Updating configuration..."
sed -i "s|image: $IMAGE_NAME:.*|image: $IMAGE_NAME:$IMAGE_TAG|g" docker-compose.prod.yml

echo "▶️ Starting container..."
docker-compose -f docker-compose.prod.yml up -d

echo "✅ Deployment completed!"