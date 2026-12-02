import { Link } from 'react-router-dom'

const imagens = import.meta.glob('./assets/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

function PaginaJogo() {
  const { url } = useParams()

  console.log('URL recebido:', url)
  console.log('Jogos:', jogos)

  const jogo = jogos.find((jogo) => jogo.url === url)

  console.log('Jogo encontrado:', jogo)

  if (!jogo) return <h2>Jogo não encontrado</h2>

  return (
    <main>
      <h1>{jogo.name}</h1>
    </main>
  )
}
export default Jogos