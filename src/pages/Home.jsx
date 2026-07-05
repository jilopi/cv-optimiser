import Hero from "../components/Hero";
import About from "../components/about";
import { Helmet } from "react-helmet-async";

function Home() {
  return (
    <>
    <Helmet>
    <title>Accueil - John Doe</title>
    <meta
        name="description"
        content="Développeur web Full Stack, découvrez le portfolio et les réalisations de John Doe."
    />
</Helmet>
      <Hero />
      <About />
    </>
  );
}

export default Home;