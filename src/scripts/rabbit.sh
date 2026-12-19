#!/usr/bin/env bash
# Գահի RabbitMQ container-ի start, stop և logs հրամանների script
set -euo pipefail

start() {
  if docker inspect gah_rabbitmq >/dev/null 2>&1; then
    echo "Գահի RabbitMQ container-ը գործարկվում է..."
    docker start gah_rabbitmq
  else
    echo "Գահի RabbitMQ container-ը չի գտնվել, ստեղծվում է նորը..."
    docker run -d --name gah_rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:3.13-management
  fi
}

case "${1:-}" in
  start) start ;;
  stop)
    echo "Գահի RabbitMQ container-ը կանգնեցվում է..."
    docker stop gah_rabbitmq
    ;;
  logs)
    echo "Ցուցադրվում են Գահի RabbitMQ container-ի log-երը..."
    docker logs -f gah_rabbitmq
    ;;
  *)
    echo "Օգտագործում՝ $0 {start|stop|logs}"
    exit 1
    ;;
esac
