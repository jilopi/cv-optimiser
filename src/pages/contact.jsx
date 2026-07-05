import { Helmet } from "react-helmet-async";
function Contact() {
  return (
<>
      <Helmet>
        <title>Contact - John Doe</title>
        <meta
          name="description"
          content="Contactez John Doe pour discuter de votre projet web."
        />
      </Helmet>
    <div className="contact-bg py-5">
  <div className="container bg-white rounded shadow p-5">
     
  
      <h1 className="text-center">ME CONTACTER</h1>

      <p className="text-center mb-2">
        Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire.
      </p>

      <hr
        className="mx-auto mb-5"
        style={{ width: "250px", border: "2px solid #0d6efd" }}
      />

      <div className="row">
        <div className="col-md-6">
          <h2>Formulaire de contact</h2>

<hr className="mb-4" />

<form>
  <div className="mb-3">
    <input
      type="text"
      className="form-control"
      placeholder="Votre nom"
      required
    />
  </div>

  <div className="mb-3">
    <input
      type="email"
      className="form-control"
      placeholder="Votre adresse email"
      required
    />
  </div>

  <div className="mb-3">
    <input
      type="tel"
      className="form-control"
      placeholder="Votre numéro de téléphone"
      required
    />
  </div>

  <div className="mb-3">
    <input
      type="text"
      className="form-control"
      placeholder="Sujet"
      required
    />
  </div>

  <div className="mb-3">
    <textarea
      className="form-control"
      rows="5"
      placeholder="Votre message"
      required
    ></textarea>
  </div>

  <div className="text-center">
    <button type="submit" className="btn btn-primary">
      Envoyer
    </button>
  </div>
</form>
        </div>

        <div className="col-md-6">
          <h2>Mes coordonnées</h2>

<hr className="mb-4" />

<p>
  📍 40 Rue Laure Diebold<br />
  69009 Lyon, France
</p>

<p>
  📞 06 20 30 40 50
</p>

<iframe
  title="Google Maps"
  src="https://www.google.com/maps?q=40+Rue+Laure+Diebold,+69009+Lyon&output=embed"
  width="100%"
  height="350"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
></iframe>
        </div>
      </div>
    </div>
  </div>
 
    </>
  );
}

export default Contact; 