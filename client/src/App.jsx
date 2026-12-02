import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import jogos from '../../server/jogos.json'
import Jogos from './Jogos.jsx'

function PaginaJogo() {
  const { url } = useParams()
  const jogo = jogos.find((jogo) => jogo.url === url)

  if (!jogo) return <h2>Jogo não encontrado</h2>

  return (
    <main>
      <h1>{jogo.name}</h1>
    </main>
  )
}

function Loja() {
  return (
    <>
      <header className="banner">
        <h1>JACINTO</h1>
        <h2>Umá loja di qualhidadi</h2>
      </header>
      <main>
        <ul>
          {jogos.map((jogo) => (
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