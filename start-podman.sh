#!/bin/bash
# Ensure podman socket is ready (optional on some systems)
# systemctl --user start podman.socket

echo "Starting Application in DEVELOPMENT mode with Podman Compose..."
# Use -f to specify the base file and the dev override file
podman compose -f docker-compose.yml -f docker-compose.dev.yml up --build
