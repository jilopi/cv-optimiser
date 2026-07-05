import apprentissage from "../assets/image/apprentissage.jpg";
import coderhtml from "../assets/image/coderhtml.jpg";
import google from "../assets/image/google.jpg";
import referencement from "../assets/image/referencement.jpg";
import responsive from "../assets/image/responsive.jpg";
import produit from "../assets/image/produit.jpg";

import { Helmet } from "react-helmet-async";
import Banner from "../components/banner";

function Blog() {
  return (
    <>
    <Helmet>
    <title>Blog - John Doe</title>
    <meta
        name="description"
        content="Articles et conseils autour du développement web."
    />
</Helmet>
      <Banner />

      <div className="container py-5">
        <h1 className="text-center">BLOG</h1>

        <p className="text-center mb-2">
          Retrouvez ici quelques articles sur le développement web.
        </p>

        <hr
          className="mx-auto mb-5"
          style={{ width: "250px", border: "2px solid #0d6efd" }}
        />

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src={coderhtml} className="card-img-top" alt="Coder en HTML CSS" />

              <div className="card-body">
                <h3 className="card-title">Coder son site en HTML/CSS</h3>

                <p className="card-text">
                  Ici nous apprenons à coder une page simple en HTML/CSS.
                </p>

                <div className="text-center">
                  <button className="btn btn-primary">Lire la suite</button>
                </div>
              </div>

              <div className="card-footer">
                Publié le 22 août 2022
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src={produit} className="card-img-top" alt="Vendre des produits" />

              <div className="card-body">
                <h3 className="card-title">Vendre ses produits sur le web</h3>

                <p className="card-text">
                  Découvrez comment présenter et vendre vos produits en ligne.
                </p>

                <div className="text-center">
                  <button className="btn btn-primary">Lire la suite</button>
                </div>
              </div>

              <div className="card-footer">
                Publié le 20 août 2022
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src={google} className="card-img-top" alt="Référencement Google" />

              <div className="card-body">
                <h3 className="card-title">Se positionner sur Google</h3>

                <p className="card-text">
                  Apprenez les bases du référencement pour améliorer votre visibilité.
                </p>

                <div className="text-center">
                  <button className="btn btn-primary">Lire la suite</button>
                </div>
              </div>

              <div className="card-footer">
                Publié le 1 août 2022
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src={responsive} className="card-img-top" alt="Responsive design" />

              <div className="card-body">
                <h3 className="card-title">Coder en responsive design</h3>

                <p className="card-text">
                  Adaptez vos sites pour qu'ils soient lisibles sur mobile et tablette.
                </p>

                <div className="text-center">
                  <button className="btn btn-primary">Lire la suite</button>
                </div>
              </div>

              <div className="card-footer">
                Publié le 31 juillet 2022
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src={referencement} className="card-img-top" alt="Techniques SEO" />

              <div className="card-body">
                <h3 className="card-title">Techniques de référencement</h3>

                <p className="card-text">
                  Comprenez les techniques de base pour optimiser un site web.
                </p>

                <div className="text-center">
                  <button className="btn btn-primary">Lire la suite</button>
                </div>
              </div>

              <div className="card-footer">
                Publié le 30 juillet 2022
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <img src={apprentissage} className="card-img-top" alt="Apprendre à coder" />

              <div className="card-body">
                <h3 className="card-title">Apprendre à coder</h3>

                <p className="card-text">
                  Quelques conseils pour progresser régulièrement en développement web.
                </p>

                <div className="text-center">
                  <button className="btn btn-primary">Lire la suite</button>
                </div>
              </div>

              <div className="card-footer">
                Publié le 12 juillet 2022
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Blog;

