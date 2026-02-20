#!/bin/bash
set -e

echo "Waiting for MySQL to be ready..."
MAX_RETRIES=30
RETRY_COUNT=0
while ! php -r "try { new PDO('mysql:host='.\$_SERVER['DB_HOST'].';port='.\$_SERVER['DB_PORT'], \$_SERVER['DB_USERNAME'], \$_SERVER['DB_PASSWORD']); echo 'ok'; } catch (Exception \$e) { exit(1); }" 2>/dev/null; do
    RETRY_COUNT=$((RETRY_COUNT + 1))
    if [ $RETRY_COUNT -ge $MAX_RETRIES ]; then
        echo "MySQL not reachable after $MAX_RETRIES attempts. Exiting."
        exit 1
    fi
    echo "  Attempt $RETRY_COUNT/$MAX_RETRIES - MySQL not ready yet..."
    sleep 2
done
echo "MySQL is ready!"

echo "Running migrations..."
php artisan migrate --force

echo "Seeding database..."
php artisan db:seed --force

echo "Creating storage link..."
php artisan storage:link --force 2>/dev/null || true

echo "Caching config..."
php artisan config:cache
php artisan route:cache
php artisan view:cache

echo "Starting supervisor..."
exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf
