import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import ContactHero from '@/components/ContactHero';
import ReadyToWorkSection from '@/components/ReadyToWorkSection';

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact Us - Constructo</title>
        <meta name="description" content="Get in touch with Constructo. We'd love to hear from you and help with your construction projects." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Header />
        <ContactHero />
        <ContactForm />
        <ReadyToWorkSection />
        <Footer />
      </main>
    </>
  );
}
