import { useState } from 'react'
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import jogos from '../../server/jogos.json'
import Jogos from './jogos.jsx'

const imagensBanners = import.meta.glob('./assets/banners/*', {
  eager: true,
  query: '?url',
  import: 'default',
})
function PaginaJogo() {
  const { url } = useParams()
  const jogo = jogos.find((jogo) => jogo.url === url)

  if (!jogo) return <h2>Jogo não encontrado</h2>

  return (
    <main className="paginaJogo">
      <div
        className="bannerJogo"
        style={{ backgroundImage: `url(${imagensBanners[jogo.banner]})` }}
      >
        <h1>{jogo.name}</h1>
        <h2>{jogo.type}</h2>
        <h3>{jogo.preco}€ | avaliação {jogo.avaliacao}</h3>
      </div>
    </main>
  )
}


function Loja() {
  const [ordenacao, setOrdenacao] = useState('avaliacao')
  const [tipo, setTipo] = useState('todos')
  const [gratis, setGratis] = useState(false)
  const [avaliacaoPositiva, setAvaliacaoPositiva] = useState(false)

  const jogosFiltrados = jogos.filter((jogo) => {
    const genero = tipo === 'todos' || jogo.type === tipo
    const gratisFiltro = !gratis || jogo.preco === 0
    const avaliacao =
      !avaliacaoPositiva || Number.parseFloat(jogo.avaliacao) >= 70

    return genero && gratisFiltro && avaliacao
  })

  const jogosOrdenados = [...jogosFiltrados].sort((a, b) => {
    if (ordenacao === 'nome') {
      return a.name.localeCompare(b.name, 'pt')
    }

    if (ordenacao === 'avaliacao') {
      return Number.parseFloat(b.avaliacao) - Number.parseFloat(a.avaliacao)
    }

    if (ordenacao === 'preco') {
      return a.preco - b.preco
    }

    return 0
  })

  return (
    <>
      <header className="bannerP">
        <h1>JACINTO</h1>
        <h2>Umá loja di qualhidadi</h2>
      </header>
      <main>
        <div className="filtrar">
          <label htmlFor="filtrar">Ordenar por:</label>
          <select
            id="filtrar"
            value={ordenacao}
            onChange={(event) => setOrdenacao(event.target.value)}
          >
            <option value="avaliacao">Avaliações (100 - 0)</option>
            <option value="nome">Nome (A-Z)</option>
            <option value="preco">Preço</option>
          </select>

          <label htmlFor="tipo">Tipo:</label>
          <select
            id="tipo"
            value={tipo}
            onChange={(event) => setTipo(event.target.value)}
          >
            <option value="todos">Todos</option>
            {[...new Set(jogos.map((jogo) => jogo.type))].map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          <label>
            <input
              type="checkbox"
              checked={gratis}
              onChange={(event) => setGratis(event.target.checked)}
            />
            Grátis
          </label>

          <label>
            <input
              type="checkbox"
              checked={avaliacaoPositiva}
              onChange={(event) => setAvaliacaoPositiva(event.target.checked)}
            />
            Avaliação positiva
          </label>
        </div>
        <ul>
          {jogosOrdenados.map((jogo) => (
            <Jogos
              key={jogo.name}
              name={jogo.name}
              imagem={jogo.imagem}
              url={jogo.url}
            />
          ))}
        </ul>
      </main>
    </>
  )
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Loja />} />
        <Route path="/jogo/:url" element={<PaginaJogo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
