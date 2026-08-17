#!/usr/bin/env bash
# Գահի RabbitMQ container-ի start, stop և logs հրամանների script
set -euo pipefail

CONTAINER="gah_rabbitmq"
IMAGE="rabbitmq:3.13-management"

start() {
  if docker inspect "$CONTAINER" >/dev/null 2>&1; then
    echo "Գահի RabbitMQ container-ը գործարկվում է..."
    docker start "$CONTAINER"
  else
    echo "Գահի RabbitMQ container-ը չի գտնվել, ստեղծվում է նորը..."
    docker run -d --name "$CONTAINER" -p 5672:5672 -p 15672:15672 "$IMAGE"
  fi
}

case "${1:-}" in
  start) start ;;
  stop)
    echo "Գահի RabbitMQ container-ը կանգնեցվում է..."
    docker stop "$CONTAINER"
    ;;
  logs)
    echo "Ցուցադրվում են Գահի RabbitMQ container-ի log-երը..."
    docker logs -f "$CONTAINER"
    ;;
  *)
    echo "Օգտագործում՝ $0 {start|stop|logs}"
    exit 1
    ;;
esac
