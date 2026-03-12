import glamorous from "glamorous";

const Nav = glamorous.nav({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px 20px",
  backgroundColor: "#222",
  color: "white"
});

const Logo = glamorous.h1({
  fontSize: "20px"
});

const Links = glamorous.div({
  display: "flex",
  gap: "20px",

  "@media (max-width: 600px)": {
    flexDirection: "column",
    alignItems: "flex-end"
  }
});

const LinkItem = glamorous.a({
  color: "white",
  textDecoration: "none",
  cursor: "pointer",

  ":hover": {
    textDecoration: "underline"
  }
});

function Navbar() {
  return (
    <Nav>
      <Logo>🎬 FilmesOnline</Logo>

      <Links>
        <LinkItem href="/">Home</LinkItem>
        <LinkItem href="/sobre">Sobre</LinkItem>
        <LinkItem href="/contato">Contato</LinkItem>
      </Links>
    </Nav>
  );
}

export default Navbar;