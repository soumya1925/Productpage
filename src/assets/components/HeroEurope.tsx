import EuropeMap from "./EuropeMap";
import "../../styles/HeroEurope.css";

const HeroEurope = () => {
  return (
    <section className="hero-europe">
      <div className="hero-card">
        <div className="hero-text">
          <span className="hero-label">About us</span>
          <h1>
            By Europeans,
            <br /> for Europeans
          </h1>
          <p>
            Our vision is to empower governments, organizations and individuals
            with control and independence in the online realm.
          </p>

          <button className="hero-btn">Read more about us →</button>
        </div>

        <EuropeMap />
      </div>
    </section>
  );
};

export default HeroEurope;
