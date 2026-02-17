import data from "./data/portfolioData.json";
import Navbar from "./components/layout/Navbar";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import AchievementsSection from "./sections/AchievementsSection";
import ServicesSection from "./sections/ServicesSection";
import ProjectsSection from "./sections/ProjectsSection";
import BlogsSection from "./sections/BlogsSection";
import EducationSection from "./sections/EducationSection";
import ExperienceSection from "./sections/ExperienceSection";
import CertificationsSection from "./sections/CertificationsSection";
import TalksSection from "./sections/TalksSection";
import PodcastsSection from "./sections/PodcastsSection";
import CodingStatsSection from "./sections/CodingStatsSection";
import ContactSection from "./sections/ContactSection";
import FooterSection from "./sections/FooterSection";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-base text-ink">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.22),_transparent_42%),radial-gradient(circle_at_bottom_right,_rgba(13,33,72,0.35),_transparent_48%)]" />
      <Navbar site={data.site} navigation={data.navigation} />
      <main className="space-y-16 pb-10 pt-6 sm:space-y-20">
        <HeroSection hero={data.hero} site={data.site} />
        <AboutSection about={data.about} aboutMeta={data.aboutMeta} />
        <AchievementsSection achievements={data.achievements} />
        <ServicesSection services={data.services} />
        <ProjectsSection projects={data.projects} />
        <BlogsSection blogs={data.blogs} />
        <EducationSection education={data.education} />
        <ExperienceSection experience={data.experience} />
        <CertificationsSection certifications={data.certifications} />
        <TalksSection talks={data.talks} />
        <PodcastsSection podcasts={data.podcasts} />
        <CodingStatsSection codingStats={data.codingStats} />
        <ContactSection
          contactForm={data.contactForm}
          contactSocials={data.contactSocials}
          site={data.site}
        />
      </main>
      <FooterSection footer={data.footer} />
    </div>
  );
}

export default App;
