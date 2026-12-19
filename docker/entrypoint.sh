#!/bin/sh
set -e

cd /var/www/html

if [ ! -f .env ]; then
    cp .env.example .env
fi

if [ -d /var/www/html ] && [ "$(id -u)" = "0" ]; then
    HOST_UID=$(stat -c %u /var/www/html)
    HOST_GID=$(stat -c %g /var/www/html)
    chown "$HOST_UID:$HOST_GID" .env 2>/dev/null || true
fi

if [ "${WAIT_FOR_DB:-true}" = "true" ] && [ -n "${DB_HOST:-}" ]; then
    echo "Waiting for database at ${DB_HOST}:${DB_PORT:-5432}..."
    until php -r '
        try {
            new PDO(
                "pgsql:host=" . getenv("DB_HOST") . ";port=" . (getenv("DB_PORT") ?: "5432") . ";dbname=" . getenv("DB_DATABASE"),
                getenv("DB_USERNAME"),
                getenv("DB_PASSWORD")
            );
        } catch (Exception $e) {
            exit(1);
        }
    ' >/dev/null 2>&1; do
        sleep 2
    done
fi

if ! grep -q '^APP_KEY=base64:' .env 2>/dev/null; then
    php artisan key:generate --ansi
fi

mkdir -p storage/framework/sessions storage/framework/views storage/framework/cache/data bootstrap/cache

if [ ! -f vendor/autoload.php ]; then
    composer install --no-interaction --no-progress --prefer-dist --no-scripts
fi

if [ ! -f bootstrap/cache/packages.php ]; then
    php artisan package:discover --ansi
fi

chown -R www-data:www-data storage bootstrap/cache 2>/dev/null || true

if [ "${RUN_MIGRATIONS:-false}" = "true" ]; then
    php artisan migrate --force --ansi
fi

exec "$@"
