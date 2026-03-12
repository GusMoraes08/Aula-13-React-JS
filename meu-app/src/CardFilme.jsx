import styled from "@emotion/styled";

const CardFilme = styled.div`
  border: 1px solid #ddd;
  border-radius: 10px;
  padding: 15px;
  margin: 10px;
  background-color: white;
  width: 200px;
  transition: 0.3s;

  &:hover {
    transform: scale(1.05);
  }
`;

const Titulo = styled.h3`
  color: #222;
`;

function Filme({ titulo }) {
  return (
    <CardFilme>
      <Titulo>{titulo}</Titulo>
    </CardFilme>
  );
}

export default Filme;