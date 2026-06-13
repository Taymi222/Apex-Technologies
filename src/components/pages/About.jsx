import AboutHero    from "./About/AboutHero";
import MissionSection from "../sections/Values";
import AboutDetails from "./About/AboutDetails";
import AboutHow     from "./About/AboutHow";
import AboutTeam    from "./About/AboutTeam";
import Footer       from "../sections/Footer";

export default function About() {
  return (
    <>
      <AboutHero />
      <MissionSection />
      <AboutDetails />
      <AboutHow />
      <AboutTeam />
      <Footer />
    </>
  );
}