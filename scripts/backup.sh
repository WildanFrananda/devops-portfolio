#!/bin/bash
# scripts/backup.sh

set -e

BACKUP_DIR="/home/lanang/backups"
TIMESTAMP=$(date +%Y%m%d_%H%M%S)
PROJECT_DIR="/home/lanang/the-lanangs"

echo "🔄 Starting backup process..."

# Create backup directory
mkdir -p $BACKUP_DIR

# Backup database if exists
if docker ps | grep -q postgres; then
    echo "📊 Backing up database..."
    docker exec postgres pg_dump -U $POSTGRES_USER $POSTGRES_DB > $BACKUP_DIR/db_backup_$TIMESTAMP.sql
fi

# Backup volumes
echo "💾 Backing up volumes..."
docker run --rm -v the-lanangs_postgres_data:/data -v $BACKUP_DIR:/backup alpine tar czf /backup/postgres_data_$TIMESTAMP.tar.gz -C /data .
docker run --rm -v the-lanangs_redis_data:/data -v $BACKUP_DIR:/backup alpine tar czf /backup/redis_data_$TIMESTAMP.tar.gz -C /data .

# Backup environment files
echo "⚙️ Backing up environment..."
cp $PROJECT_DIR/.env $BACKUP_DIR/env_backup_$TIMESTAMP

# Clean old backups (keep last 7 days)
find $BACKUP_DIR -name "*backup*" -mtime +7 -delete

echo "✅ Backup completed successfully!"