#!/bin/sh

# Replace environment variables in JavaScript files at runtime
# This allows VITE_API_URL to be configured via environment variable in containers

if [ -n "$VITE_API_URL" ]; then
    # Find all JS files and replace the placeholder
    find /usr/share/nginx/html -type f -name "*.js" -exec sed -i "s|http://localhost:8080|$VITE_API_URL|g" {} \;
fi

# Execute the main container command
exec "$@"
