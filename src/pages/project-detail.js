import Head from 'next/head';
import Header from '@/components/Header';
import ProjectDetailPage from '@/components/ProjectDetailPage';
import Footer from '@/components/Footer';

export default function ProjectDetail() {
  return (
    <>
      <Head>
        <title>Station Home - Project Detail | Constructo</title>
        <meta name="description" content="Station Home project details - A premiere address in Toronto's Financial District featuring innovative construction technologies and sustainable building practices." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Header />
        <ProjectDetailPage />
        <Footer />
      </main>
    </>
  );
}
