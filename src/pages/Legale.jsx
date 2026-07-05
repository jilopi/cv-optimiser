import { Helmet } from "react-helmet-async";


function Legale() {
  return (
    <>

      <Helmet>
        <meta name="robots" content="noindex" />
      </Helmet>
      
      <div className="container py-5">

        <h1 className="text-center">
          MENTIONS LÉGALES
        </h1>

        <hr
          className="mx-auto mb-5"
          style={{ width: "250px", border: "2px solid #0d6efd" }}
        />

        <div className="accordion" id="mentionsLegales">

          {/* Éditeur du site */}
          <div className="accordion-item">

            <h2 className="accordion-header">

              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#editeur"
              >
                Éditeur du site
              </button>

            </h2>

            <div
              id="editeur"
              className="accordion-collapse collapse show"
              data-bs-parent="#mentionsLegales"
            >

              <div className="accordion-body">

                <h2>John Doe</h2>

                <p>
                📍{" "}
                  <a
                   href="https://maps.google.com/?q=40+Rue+Laure+Diebold,+69009+Lyon,+France"
                     target="_blank"
                     rel="noopener noreferrer"
                  >
                   40 Rue Laure Diebold<br />
                   69009 Lyon, France
                  </a>
                </p>

                <p> 📱{" "}
                  <a href="tel:0620304050">
                   06 20 30 40 50
                  </a>
                </p>

                <p> ✉️{" "}
                  <a href="mailto:john.doe@gmail.com">
                  john.doe@gmail.com
                  </a>
                </p>

              </div>

            </div>

          </div>

          {/* Hébergeur */}
          <div className="accordion-item">

            <h2 className="accordion-header">

              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#hebergeur"
              >
                Hébergeur
              </button>

            </h2>

            <div
              id="hebergeur"
              className="accordion-collapse collapse"
              data-bs-parent="#mentionsLegales"
            >

              <div className="accordion-body">

                <h2>Always Data</h2>

                <p>
                📍{" "}
                   <a
                   href="https://maps.google.com/?q=91+rue+du+Faubourg+Saint+Honor%C3%A9,+75008+Paris"
                  target="_blank"
                   rel="noopener noreferrer"
                   >
                   91 rue du Faubourg Saint Honoré
                  <br />
                  75008 Paris
                   </a>
                 </p>

                <p>
                   🌐{" "}
                  <a
                   href="https://www.alwaysdata.com"
                  target="_blank"
                   rel="nofollow noreferrer"
                   >
                  www.alwaysdata.com
                  </a>
                </p>

              </div>

            </div>

          </div>

          {/* Crédits */}
          <div className="accordion-item">

            <h2 className="accordion-header">

              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#credits"
              >
                Crédits
              </button>

            </h2>

            <div
              id="credits"
              className="accordion-collapse collapse"
              data-bs-parent="#mentionsLegales"
            >

              <div className="accordion-body">

                <h2>Crédits</h2>

                <p>
                  Site développé par John Doe, étudiant du CEF.
                </p>

                <p>
                  Les images libres de droit sont issues du site Pixabay.
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default Legale;