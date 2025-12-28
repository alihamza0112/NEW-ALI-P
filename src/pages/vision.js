import Head from 'next/head';
import Header from '@/components/Header';
import VisionPage from '@/components/VisionPage';
import Footer from '@/components/Footer';

export default function Vision() {
  return (
    <>
      <Head>
        <title>Vision | Constructo</title>
        <meta name="description" content="Our vision for the future of construction - integrating the entire building lifecycle into a seamless platform to redefine how the world builds." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Header />
        <VisionPage />
        <Footer />
      </main>
    </>
  );
}
