import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { CommunitySection } from './components/CommunitySection';
import { ContactSection } from './components/ContactSection';
import { CustomizeModal } from './components/CustomizeModal';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import { PortfolioProvider } from './context/PortfolioContext';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <div className="min-h-screen bg-slate-50 text-zinc-900 dark:bg-[#03060A] dark:text-white transition-colors">
          <Navbar />
          <div className="lg:pl-20">
            <main>
              <HeroSection />
              <AboutSection />
              <EducationSection />
              <SkillsSection />
              <ProjectsSection />
              <ExperienceSection />
              <CertificationsSection />
              <AchievementsSection />
              <CommunitySection />
              <ResumeSection />
              <ContactSection />
            </main>
            <Footer />
          </div>
          <CustomizeModal />
        </div>
      </PortfolioProvider>
    </MotionConfig>
  );
}
