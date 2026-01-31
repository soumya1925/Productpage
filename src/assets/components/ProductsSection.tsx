import "../../styles/ProductsSection.css";
import ProductCard from "./ProductCard";

const ProductsSection = () => {
  return (
    <section className="products">
      <h2>Our products</h2>

      <div className="product-grid">
        <ProductCard
          title="Run safely."
          subtitle="Apura IaaS."
          description="Apura IaaS is our service allowing customers to develop applications on our secured data ownership focused platform."
          highlighted
        />

        <ProductCard
          title="Work privately."
          subtitle="Apura Workspace."
          description="Apura Workspace is our alternative for Google workspace or Microsoft Teams. Giving the tools to effectively communicate with your organization without compromising on security and privacy."
        />

        <ProductCard
          title="Share confidently."
          subtitle="Apura Socials."
          description="Is our introduction of social media applications that are essential to us these days."
        />
      </div>
    </section>
  );
};

export default ProductsSection;
