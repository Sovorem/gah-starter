# gah-starter

Gah-ը online MOBA arena խաղ է, որտեղ team captain-ները կառավարում են իրենց squad-ները: Այս repository-ն Sovorem.am-ի «Pub/Sub RabbitMQ-ով և TypeScript-ով» դասընթացի starter code-ն է:

## Ինչ կա այստեղ

- `src/internal/gamelogic/` — խաղի logic-ը (զոնաներ, unit-եր, squad move-եր, team fight-եր, match log-եր — արդեն գրված է)
- `src/internal/routing/routing.ts` — RabbitMQ-ի exchange, queue և routing key անունները
- `src/server/index.ts` — arena master-ը, որը գրելու ես դասընթացի ընթացքում
- `src/client/index.ts` — team captain-ի client-ը, որը նույնպես գրելու ես դասընթացի ընթացքում
- `src/scripts/rabbit.sh` — RabbitMQ container-ի start/stop/logs հրամանները
- `src/scripts/multiserver.sh` — մի քանի server instance միաժամանակ աշխատեցնելու script-ը

## Հրամաններ

```bash
# Տեղադրել dependency-ները
npm install

# Start անել RabbitMQ container-ը
npm run rabbit:start

# Աշխատեցնել arena master server-ը
npm run server

# Աշխատեցնել team captain client-ը
npm run client
```
