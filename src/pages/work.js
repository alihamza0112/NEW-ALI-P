import Head from 'next/head';
import Header from '@/components/Header';
import ProjectsPortfolio from '@/components/ProjectsPortfolio';
import ReadyToWorkSection from '@/components/ReadyToWorkSection';
import Footer from '@/components/Footer';
import styles from '@/styles/Work.module.css';

export default function Work() {
  return (
    <>
      <Head>
        <title>Our Work - Constructo</title>
        <meta name="description" content="View Constructo's portfolio of successful construction projects and renovations across Islamabad." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Header />
        
        {/* Our Work Heading Section */}
        <div className={styles.workHeadingSection}>
          <div className={styles.headingContainer}>
            <div className={styles.ourWorkText}>
              Our Work
              <div className={styles.orangeLine}></div>
            </div>
            <div className={styles.projectsText}>
              Projects
            </div>
            <div className={styles.descriptionText}>
              Building the future of the construction industry, one project at a time.
            </div>
            
            {/* Filter Tabs Section */}
            <div className={styles.filterTabsWrapper}>
              <div className={styles.filterTabsContainer}>
                <div className={`${styles.filterTab} ${styles.filterTabActive}`} data-tab="1">
                  All
                </div>
                <div className={styles.filterTab} data-tab="2">
                  Buildings
                </div>
                <div className={styles.filterTab} data-tab="3">
                  Residential
                </div>
                <div className={styles.filterTab} data-tab="4">
                  Hospitality
                </div>
                <div className={styles.filterTab} data-tab="5">
                  Public Buildings
                </div>
                <div className={styles.filterTab} data-tab="6">
                  Heavy Industrial
                </div>
                <div className={styles.filterTab} data-tab="7">
                  Renovation
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <ProjectsPortfolio />
        <div className={styles.readyToWorkWrapper}>
          <ReadyToWorkSection />
        </div>
        <Footer />
      </main>
    </>
  );
}
