import { Suspense } from 'react'

async function CurriculoConteudo({
  params,
}: {
  params: Promise<{ curso: string }>
}) {
  const { curso } = await params

  return <h1>Currículo: {curso}</h1>
}

export default function Curriculo({
  params,
}: {
  params: Promise<{ curso: string }>
}) {
  return (
    <Suspense fallback={null}>
      <CurriculoConteudo params={params} />
    </Suspense>
  )
}
