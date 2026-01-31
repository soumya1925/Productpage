import FooterLinks from "./FooterLinks";
import FooterMap from "./FooterMap";
import "../../styles/PageFooter.css";

const PageFooter = () => {
  return (
    <footer className="page-footer">
      <FooterLinks />
      <FooterMap />
    </footer>
  );
};

export default PageFooter;
