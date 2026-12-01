import { useState } from "react";

function Jogos({ name, type, avaliacao }) {
  const [likes, setLikes] = useState(0);

  return (
    <li>
      <b>{name}</b> — {type}, avaliação {avaliacao}
      {avaliacao >= "70%" && <span className="strong">avaliação positiva</span>}{" "}
      {avaliacao < "50%" && <span className="strong">avaliação negativa</span>}{" "}
    </li>
  );
}

export default Jogos;