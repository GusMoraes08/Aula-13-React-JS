import { useState } from "react";

function ModoTema() {
  const [modoEscuro, setModoEscuro] = useState(false);

  const alternarModo = () => {
    setModoEscuro(!modoEscuro);
  };

  const estiloPagina = {
    backgroundColor: modoEscuro ? "black" : "white",
    color: modoEscuro ? "white" : "black",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center"
  };

  const estiloBotao = {
    padding: "10px 20px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    backgroundColor: modoEscuro ? "gray" : "white",
    color: modoEscuro ? "white" : "black"
  };

  return (
    <div style={estiloPagina}>
      <h1>{modoEscuro ? "Modo Escuro" : "Modo Claro"}</h1>

      <button style={estiloBotao} onClick={alternarModo}>
        Alternar Tema
      </button>
    </div>
  );
}

export default ModoTema;