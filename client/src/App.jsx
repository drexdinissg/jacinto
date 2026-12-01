import jogos from '../../server/jogos.json'
import Jogos from './Jogos.jsx'

function App() {
  return (
    <div>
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
              type={jogo.type}
              avaliacao={jogo.avaliacao}
              preco={jogo.preco}
              imagem={jogo.imagem}
            />
          ))}
        </ul>
      </main>
    </div>
  )
}

export default App
