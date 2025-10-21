import Header from "./components/Header";
import Footer from "./components/Footer";
import Card from "./components/Card";
import Button from "./components/Button";
import Container from "./components/Container";

function App() {
  return (
    <>
      <Header titulo="React - Componentes" />

      <Container>
        <Card titulo="Curso React" descricao="Aprenda a criar componentes reutilizáveis">
          <Button texto="Saiba mais" />
        </Card>

        <Card titulo="Curso Node.js" descricao="Desenvolva APIs modernas com JavaScript">
          <Button texto="Ver detalhes" />
        </Card>

        <Card titulo="Curso de CSS" descricao="Domine o layout com Flexbox e Grid">
          <Button texto="Inscreva-se" />
        </Card>
      </Container>

      <Footer autor="Ismael Fernandes Brito" />
    </>
  );
}

export default App;
