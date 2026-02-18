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
    <div className="relative min-h-screen overflow-x-clip bg-transparent text-ink">
      <Navbar site={data.site} navigation={data.navigation} />
      <main className="space-y-16 pb-10 pt-6 sm:space-y-20">
        <HeroSection hero={data.hero} site={data.site} />
        <AchievementsSection achievements={data.achievements} />
        <AboutSection aboutMeta={data.aboutMeta} contactSocials={data.contactSocials} />
        <div className="section-shell grid gap-10 lg:grid-cols-2 lg:items-start">
          <EducationSection education={data.education} compact />
          <ExperienceSection experience={data.experience} compact />
        </div>
        <ServicesSection services={data.services} />
        <ProjectsSection projects={data.projects} />
        <BlogsSection blogs={data.blogs} />
        <CertificationsSection certifications={data.certifications} />
        <TalksSection talks={data.talks} />
        {/* <PodcastsSection podcasts={data.podcasts} /> */}
        <CodingStatsSection codingStats={data.codingStats} />
        <ContactSection
          contactForm={data.contactForm}
          site={data.site}
        />
      </main>
      <FooterSection footer={data.footer} />
    </div>
  );
}

export default App;
