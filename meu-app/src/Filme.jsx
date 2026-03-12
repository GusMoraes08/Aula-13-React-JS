import Filme from "../components/Filme";

function Home() {
  return (
    <div>
      <h1>Filmes</h1>

      <Filme titulo="Homem-Aranha" />
      <Filme titulo="Batman" />
      <Filme titulo="Vingadores" />

    </div>
  );
}

export default Home;