import SectionTitle from "../components/SectionTitle";
import AboutContent from "../components/AboutContent";

const About = () => {
  return (
    <section id="about" className="p-2 min-h-screen overflow-hidden">
      <div className="relative">
        <SectionTitle title={"About Me"} />
      </div>
      <AboutContent />
    </section>
  );
};

export default About;
