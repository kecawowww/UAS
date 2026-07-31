const palette = [
  { bg: "#EDE7F6", text: "#5E4B8B" },
  { bg: "#E3F2E1", text: "#3F6B3F" },
  { bg: "#FFF3D6", text: "#8A6A1D" },
  { bg: "#FCE4E4", text: "#9C3B3B" },
  { bg: "#E1F0F5", text: "#2E6B7E" },
  { bg: "#F5E6D8", text: "#8A5A2E" },
];

export function categoryStyle(category) {
  if (!category) return { bg: "var(--sage-soft)", text: "var(--sage)" };
  let hash = 0;
  for (let i = 0; i < category.length; i++) {
    hash = category.charCodeAt(i) + ((hash << 5) - hash);
  }
  const idx = Math.abs(hash) % palette.length;
  return palette[idx];
}