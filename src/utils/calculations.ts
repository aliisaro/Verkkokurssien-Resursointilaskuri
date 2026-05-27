export function calculateTuntivaikutus(arvio: number, perustuntimäärä: number) {
  switch (arvio) {
    case 1:
      return (Math.round(0.7 * perustuntimäärä * 10) / 10).toFixed(2)
    case 2:
      return (Math.round(0.85 * perustuntimäärä * 10) / 10).toFixed(2)
    case 3:
      return (Math.round(perustuntimäärä * 10) / 10).toFixed(2)
    case 4:
      return (Math.round(1.2 * perustuntimäärä * 10) / 10).toFixed(2)
    case 5:
      return (Math.round(1.4 * perustuntimäärä * 10) / 10).toFixed(2)
    default:
      return perustuntimäärä
  }
}