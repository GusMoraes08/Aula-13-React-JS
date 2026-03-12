import styled from "@emotion/styled";

const Botao = styled.button`
  padding: 10px 20px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s ease, color 0.3s ease;

  background-color: ${(props) =>
    props.tipo === "primario" ? "#007bff" : "#6c757d"};

  color: white;

  &:hover {
    background-color: ${(props) =>
      props.tipo === "primario" ? "#0056b3" : "#545b62"};
  }
`;

export default Botao;