import bannerImage from "../assets/image/hero.jpg";

function Banner() {
  return (
    <section
      style={{
        backgroundImage: `url(${bannerImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "220px",
      }}
    ></section>
  );
}

export default Banner;