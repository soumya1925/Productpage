import RoadmapItem from "./RoadmapItem";
import "../../styles/RoadmapItem.css"

const RoadmapSection = () => {
  return (
    <section className="roadmap">
      <h2>Our Road to Creating Data Ownership and Security</h2>

      <div className="roadmap-list">
      <RoadmapItem
  stage="Stage 1"
  title="Cloud infrastructure"
  description=""
  ctaType="demo"
/>

<RoadmapItem
  stage="Stage 2"
  title="Collaboration"
  description="EU alternative to Google Workspace Teams, Meet etc."
  active
  ctaType="try"
/>

<RoadmapItem
  stage="Stage 3"
  title="Communication"
  description="Apura IaaS is our service allowing customers to develop applications on our secured data ownership focused platform."
  ctaType="coming"
/>

<RoadmapItem
  stage="Stage 4"
  title="Connectivity"
  description="EU alternative to LinkedIn, Instagram"
  ctaType="coming"
/>

<RoadmapItem
  stage="Stage 5"
  title="Entertainment"
  description="EU alternative to YouTube, TikTok"
  ctaType="coming"
/>

      </div>
    </section>
  );
};

export default RoadmapSection;
