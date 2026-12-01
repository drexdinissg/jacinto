function Jogos({ name, type, avaliacao, preco }) {
  const nota = Number.parseInt(avaliacao, 10);
  const precoFormatado = new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
  }).format(Number(preco));

  return (
    <li>
      <b>{name}</b> — {type}, avaliação {avaliacao} — {precoFormatado}
      {nota >= 70 && <span className="positive"> — avaliação positiva</span>}
      {nota < 50 && <span className="negative"> — avaliação negativa</span>}
    </li>
  );
}

export default Jogos;