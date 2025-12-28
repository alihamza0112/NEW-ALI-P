import Head from 'next/head';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import WhoWeAre from '@/components/WhoWeAre';
import ProjectsSection from '@/components/ProjectsSection';
import ProjectsGrid from '@/components/ProjectsGrid';
import OurSectors from '@/components/OurSectors';
import OurWay from '@/components/OurWay';
import NewServicesSection from '@/components/NewServicesSection';
import BuildingForBest from '@/components/BuildingForBest';
import SafetySection from '@/components/SafetySection';
import BackgroundImageSection from '@/components/BackgroundImageSection';
import LeadershipSection from '@/components/LeadershipSection';
import InsightsSection from '@/components/InsightsSection';
import OurClientsSection from '@/components/OurClientsSection';
import ReadyToWorkSection from '@/components/ReadyToWorkSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Head>
        <title>Constructo - Build. Invest. Innovate. Succeed.</title>
        <meta name="description" content="Constructo is a forward-thinking construction company in Islamabad, known for bridging the gap between creative design and flawless execution." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Header />
        <Hero />
        <WhoWeAre />
        <ProjectsSection />
        <ProjectsGrid />
        <OurSectors />
        <OurWay />
        <NewServicesSection />
        <BuildingForBest />
        <SafetySection />
        <BackgroundImageSection />
        <LeadershipSection />
        <InsightsSection />
        <OurClientsSection />
        <ReadyToWorkSection />
        <Footer />
      </main>
    </>
  );
}