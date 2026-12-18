// Single source of truth for the map's categories. The `id` values must
// match the CHECK constraint on pois.category (db/tables/pois.sql) and the
// CATEGORIES list in the API (routes/places.js).
export const PLACE_CATEGORIES = [
  { id: "historia", label: "Historia", emoji: "🏰", color: "#9d2e21" },
  { id: "cultura", label: "Cultura", emoji: "🎭", color: "#6b4f8a" },
  { id: "comida", label: "Comer y beber", emoji: "🍽️", color: "#e7791a" },
  { id: "pub", label: "Pubs y música", emoji: "🍺", color: "#c98a1b" },
  { id: "naturaleza", label: "Parques", emoji: "🌳", color: "#3f7a4a" },
  { id: "compras", label: "Compras", emoji: "🛍️", color: "#2f6f8f" },
  { id: "otros", label: "Otros", emoji: "📍", color: "#1b2921" }
];

export const PLACE_CATEGORY_BY_ID = Object.fromEntries(PLACE_CATEGORIES.map((c) => [c.id, c]));
