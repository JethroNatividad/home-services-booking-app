FROM php:8.3-fpm-alpine AS php-base

RUN apk add --no-cache libpq libzip icu-libs oniguruma \
    && apk add --no-cache --virtual .build-deps $PHPIZE_DEPS postgresql-dev libzip-dev icu-dev oniguruma-dev \
    && docker-php-ext-install -j"$(nproc)" pdo_pgsql pgsql mbstring bcmath pcntl opcache zip intl \
    && apk del .build-deps

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

FROM oven/bun:1 AS assets

WORKDIR /app

COPY package.json bun.lockb ./
RUN bun install

COPY resources ./resources
COPY vite.config.js tsconfig.json tailwind.config.js postcss.config.js components.json ./
RUN bun run build

FROM php-base AS app

COPY composer.json composer.lock ./
RUN composer install --no-interaction --no-progress --prefer-dist --no-scripts

COPY . .
COPY --from=assets /app/public/build ./public/build
RUN composer dump-autoload --optimize

COPY docker/entrypoint.sh /usr/local/bin/entrypoint.sh
RUN chmod +x /usr/local/bin/entrypoint.sh

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["php-fpm"]
