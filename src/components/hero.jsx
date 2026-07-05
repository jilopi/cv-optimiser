import { Link } from "react-router-dom";
import heroImage from "../assets/image/hero.jpg";

function Hero() {
  return (
    <section
      className="d-flex justify-content-center align-items-center text-center text-white"
      style={{
        backgroundImage: `url(${heroImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "90vh",
      }}
    >
      <div>
        <h1>Bonjour, je suis John Doe</h1>

        <h2>Développeur web full stack</h2>

        <Link to="/services" className="btn btn-primary">
           En savoir plus
        </Link>
      </div>
    </section>
  );
}

export default Hero;