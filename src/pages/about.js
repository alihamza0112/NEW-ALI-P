import Head from 'next/head';
import Header from '@/components/Header';
import AboutUs from '@/components/AboutUs';
import ImageSection from '@/components/ImageSection';
import WhoWeAreSection from '@/components/WhoWeAreSection';
import OurFocus from '@/components/OurFocus';
import OurMission from '@/components/OurMission';
import LeadershipSection from '@/components/LeadershipSection';
import ReadyToWorkSection from '@/components/ReadyToWorkSection';
import Footer from '@/components/Footer';

export default function About() {
  return (
    <>
      <Head>
        <title>About Us - Constructo</title>
        <meta name="description" content="Learn about Constructo - a forward-thinking construction company in Islamabad offering end-to-end solutions from feasibility to construction." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Header />
        <AboutUs />
        <ImageSection />
        <OurFocus />
        <WhoWeAreSection />
        <OurMission />
        <LeadershipSection />
        <ReadyToWorkSection />
        <Footer />
      </main>
    </>
  );
}