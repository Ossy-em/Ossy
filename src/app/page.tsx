import HeroSection from "../components/hero";
import WhoWeAreSection from "../components/who-we-are";
import ProjectsSection from "../components/projects";
import SecvicesSection from "../components/services";
import Flow from "../components/flow";
import CTASection from "../components/cta";
import Footer from "../components/footer";

function Home() {
  return (
    <main className="">
      <HeroSection />
      <WhoWeAreSection />
      <ProjectsSection />
      <SecvicesSection />
      <Flow />
      <CTASection />
      <Footer />
    </main>
  );
}

export default Home;
