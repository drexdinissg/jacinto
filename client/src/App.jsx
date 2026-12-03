import { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, useParams, Link, useNavigate } from 'react-router-dom'
import jogosImportados from '../../server/jogos.json'
import Jogos from './jogos.jsx'

const imagensBanners = import.meta.glob('./assets/banners/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

function PaginaNaoEncontrada() {
  return (
    <main>
      <h1>404</h1>
      <h4 style={{ textAlign: 'center' }}>jogo não encontrado!</h4>
      <Link to="/"><h4 style={{ textAlign: 'center' }}>VOLTAR AO JACINTO</h4></Link>
    </main>
  )
}

function CriarJogo() {
  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [tipo, setTipo] = useState('')
  const [preco, setPreco] = useState('')
  const [avaliacao, setAvaliacao] = useState('')
  const [url, setUrl] = useState('')
  const [imagem, setImagem] = useState('')
  const [banner, setBanner] = useState('')

  const criarJogo = async (event) => {
    event.preventDefault()

    const novoJogo = {
      name: nome,
      type: tipo,
      preco: Number(preco),
      avaliacao: Number(avaliacao),
      url: url,
      imagem: imagem,
      banner: banner,
      lixo: './assets/lixo.png'
    }

    try {
      const resposta = await fetch('http://localhost:3000/api/jogos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(novoJogo)
      })

      if (!resposta.ok) {
        throw new Error('Erro ao criar jogo')
      }

      alert('Jogo criado com sucesso!')
      navigate('/')
    } catch (erro) {
      alert('Não foi possível criar o jogo.')
      console.error(erro)
    }
  }

  return (
    <main>
      <div>
        <h1>Criar jogo</h1>

        <form onSubmit={criarJogo}>
          <label>Nome:</label>
          <input
            type="text"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
            required
          />

          <label>Tipo:</label>
          <input
            type="text"
            value={tipo}
            onChange={(event) => setTipo(event.target.value)}
            required
          />

          <label>Preço (€):</label>
          <input
            type="number"
            min="0"
            step="0.01"
            value={preco}
            onChange={(event) => setPreco(event.target.value)}
            required
          />

          <label>Avaliação:</label>
          <input
            type="number"
            min="0"
            max="100"
            value={avaliacao}
            onChange={(event) => setAvaliacao(event.target.value)}
            required
          />

          <label>URL:</label>
          <input
            type="text"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            required
          />

          <label>Imagem:</label>
          <input
            type="text"
            value={imagem}
            onChange={(event) => setImagem(event.target.value)}
            required
          />

          <label>Banner:</label>
          <input
            type="text"
            value={banner}
            onChange={(event) => setBanner(event.target.value)}
            required
          />

          <button type="submit">Criar jogo</button>
          <button onClick={() => navigate('/')}>Voltar à loja</button>
        </form>

      </div>
    </main>

  )
}

function PaginaJogo() {
  const { url } = useParams()
  const jogo = jogosImportados.find((jogo) => jogo.url === url)
  if (!jogo) return <h4 style={{ textAlign: 'center' }}>jogo não encontrado!</h4>

  return (
    <main className="paginaJogo">
      <div
        className="bannerJogo"
        style={{ backgroundImage: `url(${imagensBanners[jogo.banner]})` }}
      >
        <h1>{jogo.name}</h1>
        <h2>{jogo.type}</h2>
        <h3>{jogo.preco}€ | avaliação {jogo.avaliacao}</h3>
        <br></br><br></br><br></br>
        <Link to="/">
          <button type="button">Voltar à loja</button>
        </Link>
      </div>
    </main>
  )
}


function Loja() {
  const [ordenacao, setOrdenacao] = useState('avaliacao')
  const [tipo, setTipo] = useState('todos')
  const [gratis, setGratis] = useState(false)
  const [avaliacaoPositiva, setAvaliacaoPositiva] = useState(false)
  const [jogos, setJogos] = useState(jogosImportados)

  useEffect(() => {
    fetch('http://localhost:3000/api/jogos')
      .then((resposta) => {
        if (!resposta.ok) throw new Error('Erro ao carregar jogos')
        return resposta.json()
      })
      .then((jogosDaApi) => setJogos(jogosDaApi))
      .catch((erro) => console.error(erro))
  }, [])

  const removerJogo = async (url) => {
    if (!window.confirm('Tem a certeza que pretende remover este jogo?')) return

    try {
      const resposta = await fetch(`http://localhost:3000/api/jogos/${encodeURIComponent(url)}`, {
        method: 'DELETE'
      })

      if (!resposta.ok) {
        throw new Error('Erro ao remover jogo')
      }

      setJogos((jogosAtuais) => jogosAtuais.filter((jogo) => jogo.url !== url))
    } catch (erro) {
      console.error(erro)
      alert('Não foi possível remover o jogo.')
    }
  }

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
          <Link to="/criar-jogo">
            <button>Criar jogo</button>
          </Link>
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
              lixo={jogo.lixo}
              url={jogo.url}
              onDelete={removerJogo}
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
        <Route path="*" element={<PaginaNaoEncontrada />} />
        <Route path="/criar-jogo" element={<CriarJogo />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
