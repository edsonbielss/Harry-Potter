// A API retorna releaseDate como texto, ex.: "June 26, 1997".
// Se o formato não puder ser interpretado, retorna "Ano indisponível".
export function getYear(releaseDate) {
  if (!releaseDate) return "Ano indisponível";

  const date = new Date(releaseDate);
  if (!Number.isNaN(date.getTime())) {
    return date.getFullYear();
  }

  // Alternativa: procura um número de 4 dígitos no texto
  const match = String(releaseDate).match(/\d{4}/);
  return match ? match[0] : "Ano indisponível";
}
