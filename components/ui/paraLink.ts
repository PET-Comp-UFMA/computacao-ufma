// O link vem do painel como a pessoa escreveu. Sem o começo certo,
// o navegador trata o texto como um caminho do próprio site (404).
//   "viplab@gmail.com"      -> "mailto:viplab@gmail.com" (abre o e-mail)
//   "instagram.com/viplab"  -> "https://instagram.com/viplab"
//   "https://..." ou "mailto:..." -> fica como está
// Campo opcional: confira antes se ele tem valor (vazio viraria "https://").
export function paraLink(texto: string): string {
  const link = texto.trim()
  if (/^[a-z][a-z0-9+.-]*:/i.test(link)) return link // já tem https:, mailto:, tel:...
  if (/^[^\s@/]+@[^\s@/]+\.[^\s@/]+$/.test(link)) return `mailto:${link}`
  return `https://${link}`
}
