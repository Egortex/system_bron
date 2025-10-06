#!/bin/sh
# entrypoint.sh
set -e


echo "Running Prisma migrations..."
npx prisma migrate deploy

echo $DATABASE_URL
npx prisma migrate status

echo "Starting app..."
node dist/src/index.js