#!/bin/bash
# Ensure podman socket is ready (optional on some systems)
# systemctl --user start podman.socket

echo "Starting Application with Podman Compose..."
podman compose up --build
