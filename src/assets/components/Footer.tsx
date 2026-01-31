import { useRef } from "react";
import "../../styles/footer.css";

export default function Footer() {
  const footerRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    footerRef.current?.scrollBy({ left: -260, behavior: "smooth" });
  };

  const scrollRight = () => {
    footerRef.current?.scrollBy({ left: 260, behavior: "smooth" });
  };

  return (
    <div className="footer-wrapper">
      <button className="footer-btn left" onClick={scrollLeft}>
        &lt;
      </button>

      <footer className="footer" ref={footerRef}>
        <div className="footer-column">
          <div className="line"></div>
          <h3>No interference</h3>
          <p>No third-party interference</p>
        </div>

        <div className="footer-column">
          <div className="line"></div>
          <h3>1st cloud platform</h3>
          <p>To allow data control and ownership</p>
        </div>

        <div className="footer-column">
          <div className="line"></div>
          <h3>1st cloud infrastructure</h3>
          <p>To provide transparency over your data streams</p>
        </div>

        <div className="footer-column">
          <div className="line"></div>
          <h3>Dynamic infrastructure</h3>
          <p>HR / Management Round (Mumbai)</p>
        </div>
      </footer>

      <button className="footer-btn right" onClick={scrollRight}>
        &gt;
      </button>
    </div>
  );
}
