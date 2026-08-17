// Every exchange name, queue name and routing-key prefix Gah uses on RabbitMQ.
// Both the server and the clients import from here so nobody mistypes a name.

export const ExchangeGahDirect = "gah_direct";
export const ExchangeGahTopic = "gah_topic";

export const PauseKey = "pause";
export const SquadMovesPrefix = "squad_moves";
export const TeamFightPrefix = "teamfight";
export const MatchLogSlug = "match_logs";
