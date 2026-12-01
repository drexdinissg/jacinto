const imagens = import.meta.glob('./assets/*', {
  eager: true,
  query: '?url',
  import: 'default',
});

function Jogos({ name, type, avaliacao, preco, imagem }) {
  const nota = Number.parseInt(avaliacao, 10);
  const precoFormatado = new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  }).format(Number(preco));

  return (
    <li>
      <img src={imagens[imagem]} alt={name} />
      <b>{name}</b> — {type}, avaliação {avaliacao} — {precoFormatado}
      {nota >= 70 && <span className="positive"> — avaliação positiva</span>}
      {nota < 50 && <span className="negative"> — avaliação negativa</span>}
    </li>
  );
}

export default Jogos;