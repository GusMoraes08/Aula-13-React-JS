import styled from "@emotion/styled";

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: #f4f4f4;
`;

const Form = styled.form`
  background: white;
  padding: 30px;
  border-radius: 10px;
  width: 300px;
  display: flex;
  flex-direction: column;
  gap: 15px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
`;

const Titulo = styled.h2`
  text-align: center;
`;

const Input = styled.input`
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #ccc;
  font-size: 16px;

  &:focus {
    outline: 2px solid #4a90e2;
    border-color: #4a90e2;
  }
`;

const Botao = styled.button`
  padding: 10px;
  border: none;
  border-radius: 8px;
  background-color: #4a90e2;
  color: white;
  font-size: 16px;
  cursor: pointer;

  box-shadow: 0 4px 6px rgba(0,0,0,0.2);
  transition: all 0.15s ease;

  &:active {
    box-shadow: 0 2px 3px rgba(0,0,0,0.2);
    transform: translateY(2px);
  }
`;

function Login() {
  return (
    <Container>
      <Form>
        <Titulo>Login</Titulo>

        <Input type="email" placeholder="Email" />
        <Input type="password" placeholder="Senha" />

        <Botao>Entrar</Botao>
      </Form>
    </Container>
  );
}

export default Login;