function Jogos({ name, imagem }) {
  const imagens = import.meta.glob('./assets/*', {
    eager: true,
    query: '?url',
    import: 'default',
  });

  return (
    <li>
      <img src={imagens[imagem]} alt={name} />
      <b>{name}</b>
    </li>
  );
}

export default Jogos;