import { Link } from "react-router-dom";
import { FaGithub, FaTwitter, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <footer>
      <div className="bg-light py-5">
        <div className="container">
          <div className="row">

            <div className="col-md-3 mb-4">
              <h5>John Doe</h5>
              <p>
                40 Rue Laure Diebold<br />
                69009 Lyon, France<br />
                Téléphone :{" "}
                <a href="tel:0620304050">06 20 30 40 50</a>
              </p>

              <div className="d-flex gap-3">
                <a
                  href="https://github.com/github-john-doe"
                  target="_blank"
                 rel="noopener noreferrer nofollow"
                >
                  <FaGithub size={28} />
                </a>

                <a
                  href="https://twitter.com"
                  target="_blank"
                   rel="noopener noreferrer nofollow"
                >
                  <FaTwitter size={28} />
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                >
                  <FaLinkedin size={28} />
                </a>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <h5>Liens utiles</h5>
              <ul className="text-start" >
                <li><Link to="/">› Accueil</Link></li>
                <li><Link to="/#about">› À propos</Link></li>
                <li><Link to="/services">› Services</Link></li>
                <li><Link to="/contact">› Me contacter</Link></li>
                <li><Link to="/legal">› Mentions légales</Link></li>
              </ul>
            </div>

            <div className="col-md-3 mb-4">
              <h5>Mes dernières réalisations</h5>
              <ul  className="text-start">
                <li><Link to="/portfolio">› Fresh Food</Link></li>
                <li><Link to="/portfolio">› Restaurant Akira</Link></li>
                <li><Link to="/portfolio">› Espace bien-être</Link></li>
              </ul>
            </div>

            <div className="col-md-3 mb-4" >
              <h5>Mes derniers articles</h5>
              <ul className="text-start"  >
                <li><Link to="/blog">› Coder son site en HTML/CSS</Link></li>
                <li><Link to="/blog">› Vendre ses produits sur le web</Link></li>
                <li><Link to="/blog">› Se positionner sur Google</Link></li>
              </ul>
            </div>

          </div>
        </div>
      </div>

      <div className="bg-dark text-white text-center py-3">
        © Designed by John Doe
      </div>
    </footer>
  );
}

export default Footer;