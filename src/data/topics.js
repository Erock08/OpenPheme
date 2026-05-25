// Topic-IDs + zugehörige GDELT-Queries für die Themen-Detailseiten.
// Werden sowohl von TopicChips (Hover-Prefetch) als auch von App.jsx
// (Route-Resolution) konsumiert.

export const TOPIC_IDS = [
  'politics', 'technology', 'climate', 'economy',
  'health', 'science', 'culture', 'conflict',
]

export const TOPIC_QUERIES = {
  politics:   { q: 'politics OR election OR parliament', kicker: 'politik · global' },
  technology: { q: 'technology OR AI OR semiconductor',  kicker: 'technologie · global' },
  climate:    { q: 'climate OR emissions OR renewable',  kicker: 'klima · global' },
  economy:    { q: 'economy OR inflation OR markets',    kicker: 'wirtschaft · global' },
  health:     { q: 'health OR pandemic OR vaccine',      kicker: 'gesundheit · global' },
  science:    { q: 'science OR research OR discovery',   kicker: 'wissenschaft · global' },
  culture:    { q: 'culture OR film OR literature',      kicker: 'kultur · global' },
  conflict:   { q: 'conflict OR war OR ceasefire',       kicker: 'konflikt · global' },
}
