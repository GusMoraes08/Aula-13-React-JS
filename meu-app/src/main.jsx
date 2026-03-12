import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import Inverter from './Inverter.jsx';
import StyleComponent from './Style/component.jsx';
import TaggedComponentLiteral from './TaggedComponentLiteral.jsx';
import ModoEscuro from './ModoEscuro.jsx';
import CardFilme from './CardFilme.jsx';
import Home from './Pagina.jsx';
import Css from './Css.jsx';
import Botao from './Botao.jsx';
import NavBar from './NavBar.jsx';
import Grid from './Grid.jsx';
import Login from './Login.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Inverter />
    < StyleComponent />
    < TaggedComponentLiteral />
    < ModoEscuro />
    <CardFilme />
    <Home />
    <Pagina />
    <Filme />
    <Css />
    <Botao />
    <NavBar />
    <Grid />
    <Login />
  </StrictMode>,
)
