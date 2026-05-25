// Topic-IDs + zugehörige GDELT-Queries für die Themen-Detailseiten.
// Die Queries selbst bleiben in Englisch — GDELT findet damit auch
// internationale Quellen am zuverlässigsten.
//
// Der Kicker („politik · global") wird zur Render-Zeit aus der aktiven
// Übersetzung gebaut (siehe App.jsx::topicPreset), damit er sich
// korrekt mit der Sprache ändert.

export const TOPIC_IDS = [
  'politics', 'technology', 'climate', 'economy',
  'health', 'science', 'culture', 'conflict',
]

export const TOPIC_QUERIES = {
  politics:   'politics OR election OR parliament',
  technology: 'technology OR AI OR semiconductor',
  climate:    'climate OR emissions OR renewable',
  economy:    'economy OR inflation OR markets',
  health:     'health OR pandemic OR vaccine',
  science:    'science OR research OR discovery',
  culture:    'culture OR film OR literature',
  conflict:   'conflict OR war OR ceasefire',
}
