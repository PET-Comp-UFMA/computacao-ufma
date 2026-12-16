// O painel do Payload ainda não é compatível com a checagem de
// "navegação instantânea" do Next (cacheComponents). Desligamos
// a checagem só aqui; as páginas do site continuam sendo checadas.
export const instant = false

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children
}
