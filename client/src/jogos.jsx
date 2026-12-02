import { Link } from 'react-router-dom'

const imagens = import.meta.glob('./assets/*', {
  eager: true,
  query: '?url',
  import: 'default',
})

function Jogos({ name, imagem, url, lixo, onDelete }) {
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

  const nomeLixo = lixo
    ?.split('/')
    .pop()
    ?.replace(/\.[^.]+$/, '')
    .toLowerCase()

  const lixoEncontrado = Object.entries(imagens).find(([caminho]) => {
    const nomeImagem = caminho
      .split('/')
      .pop()
      ?.replace(/\.[^.]+$/, '')
      .toLowerCase()

    return nomeImagem === nomeLixo
  })?.[1]

  return (
    <li className="cartaoJogo">
      <Link to={`/jogo/${url}`}>
        {imagemEncontrada && <img src={imagemEncontrada} alt={name} />}
        <b>{name}</b>
      </Link>
      {lixoEncontrado && (
        <button
          className="botaoRemover"
          type="button"
          onClick={() => onDelete(url)}
          aria-label={`Remover ${name}`}
          title={`Remover ${name}`}
        >
          <img src={lixoEncontrado} alt="" />
        </button>
      )}
    </li>
  )
}

export default Jogos