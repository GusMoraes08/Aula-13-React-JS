import styled from "styled-components";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  padding: 20px;
`;

const Card = styled.div`
  border: 1px solid #ddd;
  border-radius: 10px;
  overflow: hidden;
  transition: transform 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }
`;

const Imagem = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

function Galeria() {
  const imagens = [
    "https://picsum.photos/300/200?1",
    "https://picsum.photos/300/200?2",
    "https://picsum.photos/300/200?3",
    "https://picsum.photos/300/200?4",
    "https://picsum.photos/300/200?5",
    "https://picsum.photos/300/200?6"
  ];

  return (
    <Grid>
      {imagens.map((img, index) => (
        <Card key={index}>
          <Imagem src={img} alt="imagem" />
        </Card>
      ))}
    </Grid>
  );
}

export default Galeria;