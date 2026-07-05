import jeanDoe from "../assets/image/jean doe.jpg";

function About() {
  return (
    <section className="container my-5">

      <h2 className="mb-4">À propos</h2>

      <div className="row">

        <div className="col-md-6">
          <>
  <h3>À propos</h3>

  <p>
    Passionné par l'informatique et les nouvelles technologies,
    j'ai suivi une formation d'intégrateur-développeur web.
  </p>

  <p>
    Aujourd'hui je développe des sites web modernes avec HTML,
    CSS, JavaScript et React.
  </p>

  <p>
    J'aime apprendre de nouvelles technologies et créer des
    interfaces simples et efficaces.
  </p>
</>
        </div>

        <div className="col-md-6">
         <img
  src={jeanDoe}
  alt="John Doe"
  className="img-fluid"
/>

<h3>Mes compétences</h3>

<p>HTML5 90%</p>

<div className="progress mb-3">
  <div
    className="progress-bar bg-danger"
    style={{ width: "90%" }}
  >
   
  </div>
</div>

<p>CSS3 80%</p>
<div className="progress mb-3">
  <div
    className="progress-bar bg-info"
    style={{ width: "80%" }}
  >
   
  </div>
</div>

<p>JavaScript 70%</p>
<div className="progress mb-3">
  <div
    className="progress-bar bg-warning"
    style={{ width: "70%" }}
  >
   
  </div>
</div>

<p>PHP 60%</p>
<div className="progress mb-3">
  <div
    className="progress-bar bg-success"
    style={{ width: "60%" }}
  >
   
  </div>
</div>

<p>React 50%</p>
<div className="progress mb-3">
  <div
    className="progress-bar bg-primary"
    style={{ width: "50%" }}
  >
   
  </div>
</div>
        </div>

      </div>

    </section>
  );
}

export default About;