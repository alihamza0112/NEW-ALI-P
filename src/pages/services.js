import Head from 'next/head';
import Header from '@/components/Header';
import ServicePage from '@/components/ServicePage';
import Footer from '@/components/Footer';

export default function Services() {
  return (
    <>
      <Head>
        <title>Services - Constructo</title>
        <meta name="description" content="Explore Constructo's comprehensive construction services including feasibility studies, construction, consultancy, and renovations." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Header />
        <ServicePage />
        <Footer />
      </main>
    </>
  );
}
