import EuropeSVG from "../icons/EuropeSVG.svg?react";

const EuropeMap = () => {
  return (
    <div className="map-container">
      <EuropeSVG className="europe-map" />

      <div className="star-ring">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="star" />
        ))}
      </div>
    </div>
  );
};

export default EuropeMap;
