type ProductCardProps = {
    title: string;
    subtitle: string;
    description: string;
    highlighted?: boolean;
  };
  
  const ProductCard = ({
    title,
    subtitle,
    description,
    highlighted = false,
  }: ProductCardProps) => {
    return (
      <div className={`product-card${highlighted ? " highlighted" : ""}`}>
        <div className="product-content">
          <h3 className="p-title">{title}</h3>
          <h3 className="p-subtitle">{subtitle}</h3>
          <p>{description}</p>
        </div>
  
        <div className="product-actions">
          <button className="btn-read">Read more →</button>
          <button className="btn-demo">Book a demo</button>
        </div>
      </div>
    );
  };
  
  export default ProductCard;
    