# Laboratórios

A página principal usa PageBanner e Breadcrumb existentes. Header, Footer, fonte e cores vêm da base do projeto.

## Organização

- `dados.ts`: lista tipada, na ordem do Figma. Nomes e descrições curtas vêm do repositório de referência.
- `LabCard.tsx`: apresentação de um laboratório, com imagens locais e link para sua página.
- `app/pesquisa/laboratorios/page.tsx`: banner, introdução e grade responsiva.
- `app/pesquisa/laboratorios/[slug]/page.tsx`: página de servidor, metadados próprios, parâmetros estáticos e 404 para slugs desconhecidos.
- `components/ui/PaginaGrupo.tsx`: conteúdo reutilizável de servidor; renderiza somente as seções com dados e aceita rótulos personalizados.
- `components/ui/grupo.ts`: tipos comuns dos grupos e das seções opcionais.
- `components/ui/CarrosselFotos.tsx`: componente de cliente responsável pela troca das fotos.

Referências: frame 1:1147 do Figma QXkIu6UYPLS1q8BzGsjmxo e branch laboratorios de PET-Comp-UFMA/petcompnewwebsite.

## Integração dos detalhes

O link Saiba mais abre `/pesquisa/laboratorios/[slug]`. O `id` de cada item em `dados.ts` é seu slug estável (por exemplo, `viplab` e `lsdi`). Novos laboratórios ganham uma página automaticamente a partir dessa lista, sem duplicar o layout.

Os campos de detalhes são opcionais. Os dados provisórios do VIPLab continuam sinalizados em `dados.ts` para substituição pela equipe. O modal foi removido conforme a issue #47.

## Decisões visuais

A grade preserva a ordem, os logos, as faixas ilustradas e os cantos arredondados do protótipo. As imagens foram exportadas do Figma; suas cores fazem parte dos assets. A interface usa somente cores e fonte do tema. O texto escuro sobre o verde e o botão verde-escuro com texto claro priorizam contraste. Textos de preenchimento foram substituídos pelos nomes completos da referência.

O `PageBanner` aceita `tituloTag="p"` nesta página para que o nome do laboratório seja o único `h1`. O padrão continua `h1` nas demais páginas. Nenhum estilo global ou dependência foi alterado.

## Verificação

Com o servidor iniciado, execute `node --test tests/laboratorios.test.mjs` (Node.js 24). Para testar outro endereço, defina `LABS_BASE_URL`. Os testes conferem links, acesso direto, metadados, título principal, breadcrumb, volta à listagem e resposta 404.
