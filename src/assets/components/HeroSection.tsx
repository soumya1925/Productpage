import "../../styles/HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
       
      <div className="hero-row">
        <h1 className="hero-title">Join the future of data sovereignty</h1>

        <div className="hero-input-group">
          <input
            type="email"
            placeholder="Enter your email"
            className="hero-input"
          />
          <button className="hero-button">Join</button>
        </div>
      </div>
      <div className="line"></div>
    </section>
    
  );
};

export default HeroSection;
