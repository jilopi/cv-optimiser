import Banner from "../components/banner";
import { Helmet } from "react-helmet-async";

function Services() {
  return (
    <>
    <Helmet>
    <title>Services - John Doe</title>
    <meta
        name="description"
        content="Découvrez les services de développement web proposés par John Doe."
    />
</Helmet>
      <Banner />

      <div className="container py-5">

        <h1 className="text-center">
          MON OFFRE DE SERVICES
        </h1>

        <p className="text-center mb-2">
          Voici les prestations sur lesquelles je peux intervenir.
        </p>

        <hr
          className="mx-auto mb-5"
          style={{ width: "250px", border: "2px solid #0d6efd" }}
        />

        <div className="row">

          <div className="col-md-4">

             <div className="card shadow-sm h-100">

               <div className="card-body text-center">

                <h1>💻</h1>

                <h3 className="card-title">
                UX Design
                </h3>

                <p className="card-text">
                 L'UX Design est une méthode de conception centrée sur
                 l'utilisateur afin d'offrir une meilleure expérience.
                </p>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow-sm h-100">

              <div className="card-body text-center">

                 <h1>🌐</h1>

                <h3 className="card-title">
                  Développement Web
                </h3>

                 <p className="card-text">
                Création de sites internet modernes avec HTML, CSS,
                 JavaScript, React et PHP.
                </p>

              </div>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow-sm h-100">

              <div className="card-body text-center">

                 <h1>🔍</h1>

                <h3 className="card-title">
                  référencement
                </h3>

                 <p className="card-text">
                 Optimisation du référencement naturel (SEO)
                 afin d'améliorer la visibilité d'un site.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Services;