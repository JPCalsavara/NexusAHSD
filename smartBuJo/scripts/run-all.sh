#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

ACTION="${1:-up}"

case "$ACTION" in
  up)
    echo "[SmartBuJo] Building and starting all services..."
    docker compose up -d --build
    ;;
  down)
    echo "[SmartBuJo] Stopping all services..."
    docker compose down
    ;;
  restart)
    echo "[SmartBuJo] Restarting all services..."
    docker compose down
    docker compose up -d --build
    ;;
  logs)
    echo "[SmartBuJo] Streaming logs..."
    docker compose logs -f --tail=200
    ;;
  status)
    docker compose ps
    ;;
  *)
    echo "Usage: ./scripts/run-all.sh [up|down|restart|logs|status]"
    exit 1
    ;;
esac
