import "../../styles/NewsletterCTA.css";

const NewsletterCTA = () => {
  return (
    <section className="newsletter">
      <div className="newsletter-left">
        <h3>Subscribe to our Newsletter</h3>
        <p>
          If you want to follow our progress on developing what Europeans want
          and need, done by Europeans.
        </p>
      </div>

      <div className="newsletter-right">
        <input type="email" placeholder="Enter your email" />
        <button className="newsletter-btn">
  <span className="btn-text">Subscribe to our newsletter</span>
  <span className="btn-arrow">→</span>
</button>
      </div>
    </section>
  );
};

export default NewsletterCTA;
