#!/bin/bash
# backup.sh

set -e

BACKUP_DIR="/home/lanang/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
PROJECT_DIR="/home/lanang/the-lanangs"

echo "💾 Starting backup process..."

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup project files
echo "📁 Backing up project files..."
tar -czf $BACKUP_DIR/project_backup_$TIMESTAMP.tar.gz -C $PROJECT_DIR .

# Backup docker images
echo "🐳 Backing up current docker image..."
docker save registry.gitlab.com/stt-terpadu-nurul-fikri/devops/242/lanang-ogah-mundur/final-project:latest > $BACKUP_DIR/image_backup_$TIMESTAMP.tar

# Clean old backups (keep last 5)
echo "🧹 Cleaning old backups..."
ls -t $BACKUP_DIR/project_backup_*.tar.gz | tail -n +6 | xargs -r rm
ls -t $BACKUP_DIR/image_backup_*.tar | tail -n +6 | xargs -r rm

echo "✅ Backup completed successfully!"
echo "📍 Backup location: $BACKUP_DIR"