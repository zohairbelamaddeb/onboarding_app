#!/bin/bash

# Copy .env if it doesn't exist
if [ ! -f .env ]; then
    cp .env.example .env
fi

# Update .env for Docker
sed -i 's/DB_HOST=127.0.0.1/DB_HOST=db/g' .env
sed -i 's/REDIS_HOST=127.0.0.1/REDIS_HOST=redis/g' .env

# Build and start containers
docker compose up -d --build

# Install PHP dependencies
docker compose exec app composer install

# Generate key if not set
if ! grep -q "APP_KEY=base64" .env; then
    docker compose exec app php artisan key:generate
fi

# Run migrations
docker compose exec app php artisan migrate

# Install JS dependencies
docker compose exec node npm install

echo "---------------------------------------------------"
echo "Application is ready!"
echo "URL: http://localhost:8000"
echo "Vite: http://localhost:5173"
echo "---------------------------------------------------"
