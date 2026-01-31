type RoadmapItemProps = {
    stage: string;
    title: string;
    description: string;
    active?: boolean;
    ctaType?: "demo" | "try" | "coming";
  };
  
  const RoadmapItem = ({
    stage,
    title,
    description,
    active = false,
    ctaType = "coming",
  }: RoadmapItemProps) => {
    return (
      <div className={`roadmap-row ${active ? "active" : ""}`}>
        <div className="cell stage-cell">{stage}</div>
        <div className="cell title-cell">{title}</div>
        <div className="cell desc-cell">{description}</div>
  
        <div className="cell action-cell">
          {ctaType === "demo" && (
            <button className="try-btn always-visible">Book a demo</button>
          )}
  
          {ctaType === "try" && (
            <button className="try-btn always-visible">Try it</button>
          )}
  
          {ctaType === "coming" && (
            <span className="coming-soon">Coming soon</span>
          )}
  
          <span className="arrow">→</span>
        </div>
      </div>
    );
  };
  
  export default RoadmapItem;