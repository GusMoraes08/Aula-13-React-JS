/** @jsxImportSource @emotion/react */

import { css } from "@emotion/react";

const container = css`
  padding: 20px;
  background-color: #f4f4f4;
`;

const titulo = css`
  color: #333;
  font-size: 28px;
`;

function Home() {
  return (
    <div css={container}>
      <h1 css={titulo}>Lista de Filmes</h1>
      <p>Confira os filmes disponíveis</p>
    </div>
  );
}

export default Home;