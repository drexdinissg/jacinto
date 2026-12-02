import { Link } from 'react-router-dom'

const imagens = import.meta.glob('./assets/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

function Jogos({ name, imagem, url }) {
  const nomeArquivo = imagem
    ?.split('/')
    .pop()
    ?.replace(/\.[^.]+$/, '')
    .toLowerCase()

  const imagemEncontrada = Object.entries(imagens).find(([caminho]) => {
    const nomeImagem = caminho
      .split('/')
      .pop()
      ?.replace(/\.[^.]+$/, '')
      .toLowerCase()

    return nomeImagem === nomeArquivo
  })?.[1]

  return (
    <li>
      <Link to={`/jogo/${url}`}>
        {imagemEncontrada && <img src={imagemEncontrada} alt={name} />}
        <b>{name}</b>
      </Link>
    </li>
  )
}

export default Jogos