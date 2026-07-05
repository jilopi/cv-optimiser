import Banner from "../components/banner";
import panierfruit from "../assets/image/panierfruit.jpg"
import nouriture from "../assets/image/nouriture.jpg"
import bienetre from "../assets/image/bienetre.jpg"
import { Helmet } from "react-helmet-async";

function portfolio() {
  return (
    <>
    <Helmet>
    <title>Portfolio - John Doe</title>
    <meta
        name="description"
        content="Découvrez les réalisations de John Doe en développement web."
    />
</Helmet>
      <Banner />
<div className="container py-5">

        <h1 className="text-center">
          PORTFOLIO
        </h1>

        <p className="text-center mb-2">
          Voici quelqu-unes de mes réalisations
        </p>

        <hr
          className="mx-auto mb-5"
          style={{ width: "250px", border: "2px solid #0d6efd" }}
        />

        <div className="row">



          <div className="col-md-4">

            <div className="card shadow-sm h-100">

               <img
               src={panierfruit}
               className="card-img-top"
               alt="Fresh Food"
               />

              <div className="card-body text-center">

                <h3 className="card-title">
                 Fresh Food
                </h3>

                <p className="card-text">
                Réalisation d'un site avec commande en ligne.
                </p>

                <button className="btn btn-outline-primary">
                Voir
                </button>

              </div>

              <div className="card-footer text-center">
               Site réalisé avec PHP et MySQL
              </div>

            </div>

          </div>



          <div className="col-md-4">

            <div className="card shadow-sm h-100">

               <img
               src={nouriture}
               className="card-img-top"
               alt="Fresh Food"
               />

              <div className="card-body text-center">

                <h3 className="card-title">
                 Restaurant Akira
                </h3>

                <p className="card-text">
                Réalisation d'un site vitrine
                </p>

                <button className="btn btn-outline-primary">
                Voir
                </button>

              </div>

              <div className="card-footer text-center">
               Site réalisé avec worldpress
              </div>

            </div>

          </div>



          <div className="col-md-4">

            <div className="card shadow-sm h-100">

               <img
               src={bienetre}
               className="card-img-top portofio-image"
               alt="Fresh Food"
               />

              <div className="card-body text-center">

                <h3 className="card-title">
                 Espace bien-être
                </h3>

                <p className="card-text">
                Réalisation d'un site vitrine pour un practicien
                en bien être
                </p>

                <button className="btn btn-outline-primary">
                Voir
                </button>

              </div>

              <div className="card-footer text-center">
               Site réalisé avec PHP et MySQL
              </div>



            </div>

          </div>
          


          

          
            

        </div>

      </div>
    </>
  );
}

export default portfolio;
