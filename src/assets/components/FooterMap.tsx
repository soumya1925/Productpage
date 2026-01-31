import EuropeSVG from "../icons/EuropeSVG.svg?react";
import "../../styles/FooterMap.css";

const FooterMap = () => {
  return (
    <div className="footer-map">
      <EuropeSVG className="map" />

      <div className="eu-stars">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="star">
            ★
          </span>
        ))}
      </div>
    </div>
  );
};

export default FooterMap;

