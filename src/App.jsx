import { useEffect } from "react";
import {
  Navigation,
  Hero,
  TrustBar,
  About,
  Services,
  Advisory,
  AIInnovation,
  Team,
  Impact,
  Why,
  CTA,
  Contact,
  Footer,
  SectionDivider,
} from "./components";

function App({ navigate, hash }) {
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace("#", "");
    const handle = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 50);
    return () => clearTimeout(handle);
  }, [hash]);

  return (
    <div className="home-page">
      <div className="glow glow-1"></div>
      <div className="glow glow-2"></div>
      <Navigation navigate={navigate} />
      <Hero navigate={navigate} />
      <TrustBar />
      <SectionDivider variant="gold" />
      <About />
      <SectionDivider />
      <Services />
      <SectionDivider variant="cyan" />
      <Advisory />
      <SectionDivider />
      <AIInnovation />
      <SectionDivider variant="gold" />
      <Team navigate={navigate} />
      <SectionDivider />
      <Impact />
      <SectionDivider variant="cyan" />
      <Why />
      <SectionDivider />
      <CTA navigate={navigate} />
      <SectionDivider variant="gold" />
      <Contact />
      <Footer navigate={navigate} />
    </div>
  );
}

export default App;
