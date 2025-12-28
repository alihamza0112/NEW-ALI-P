import Head from 'next/head';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ReadyToWorkSection from '@/components/ReadyToWorkSection';
import NewsGrid from '@/components/NewsGrid';
import styles from '@/styles/News.module.css';

import { useEffect, useRef } from 'react';

export default function News() {
  const heroRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.animate);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      if (heroRef.current) {
        observer.unobserve(heroRef.current);
      }
    };
  }, []);
  const newsArticles = [
    {
      id: 1,
      title: "Winthrop Center Will Be One of the World's Largest Passive House Buildings",
      excerpt: "In design, sustainability, and programming, the Boston University Center for Computing & Data Sciences marks the future of construction in higher education. The 19-story, 350,000-square-foot",
      image: "/GettyImages-1197454690.webp",
      category: "Innovation",
      link: "#"
    },
    {
      id: 2,
      title: "Our Approach to Sustainability",
      excerpt: "Discover how we're implementing sustainable practices in our construction projects.",
      image: "/GettyImages-1198057584.webp",
      category: "Report",
      link: "#"
    },
    {
      id: 3,
      title: "Corporate Social Responsibility Report 2022",
      excerpt: "Our comprehensive report on our commitment to social responsibility and community impact.",
      image: "/pexels-kindel-media-9800090.webp",
      category: "Report",
      link: "#"
    },
    {
      id: 4,
      title: "Solving the Puzzle of Sustainability in Higher Education Construction",
      excerpt: "Exploring innovative approaches to sustainable construction in educational institutions.",
      image: "/pexels-kindel-media-9800090-2.webp",
      category: "Community",
      link: "#"
    },
    {
      id: 5,
      title: "Thompson Hollywood Hotel Awarded 'Best Commercial Project' at Pacific Coast",
      excerpt: "Celebrating excellence in commercial construction and design.",
      image: "/pexels-matheus-viana-2414036.jpg",
      category: "Community",
      link: "#"
    },
    {
      id: 6,
      title: "Aviation Construction Reaching New Heights",
      excerpt: "Innovative approaches to aviation infrastructure development.",
      image: "/pexels-lilli-waugh-2407196.jpg",
      category: "Community",
      link: "#"
    },
    {
      id: 7,
      title: "Solving the Puzzle of Sustainability in Higher Education Construction",
      excerpt: "Continued exploration of sustainable practices in educational construction.",
      image: "/pexels-chait-goli-2088233.jpg",
      category: "Community",
      link: "#"
    },
    {
      id: 8,
      title: "Not One, But Two Air-Rights Projects Rise Over Massachusetts Turnpike in Boston",
      excerpt: "Revolutionary air-rights development projects transforming urban infrastructure.",
      image: "/pexels-photoscom-93400-2.jpg",
      category: "Innovation",
      link: "#"
    },
    {
      id: 9,
      title: "Virgin Voyages Celebrates Grand Opening of New Terminal V",
      excerpt: "A milestone in maritime infrastructure and luxury travel facilities.",
      image: "/GettyImages-1198057584.webp",
      category: "Innovation",
      link: "#"
    },
    {
      id: 10,
      title: "BU's Jenga Building is Coming Together Over the Charles River",
      excerpt: "Innovative architectural design taking shape over the iconic Charles River.",
      image: "/pexels-mantas-sinkevicius-1106476-1.jpg",
      category: "Innovation",
      link: "#"
    }
  ];

  return (
    <>
      <Head>
        <title>News - Constructo</title>
        <meta name="description" content="Stay updated with the latest news, insights, and developments in construction and infrastructure from Constructo." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main>
        <Header />
        
        {/* Hero Section */}
        <section ref={heroRef} className={`${styles.heroSection} ${styles.slideUpAnimation}`}>
          <div className={styles.container}>
            <div className={styles.heroContent}>
              <div className={styles.heroLeft}>
                <div className={styles.insightsIcon}>
                  <i className={styles.themeIcon}></i>
                  <span className={styles.insightsLabel}>Insights</span>
                </div>
                <h1 className={styles.heroTitle}>News</h1>
              </div>
              <div className={styles.heroRight}>
                <p className={styles.heroDescription}>
                  Our people are dedicated to finding solutions to every challenge. That spirit makes for some great stories.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Article Section */}
        <section className={`${styles.featuredArticleSection} ${styles.elementorHiddenMobile}`}>
          <div className={styles.elementorContainer}>
            <div className={styles.elementorColumn}>
              <div className={styles.elementorWidgetWrap}>
                <div className={styles.postsContainer}>
                  <article className={styles.featuredPost}>
                    <a className={styles.thumbnailLink} href={newsArticles[0].link}>
                      <div className={styles.thumbnail}>
                        <img 
                          src={newsArticles[0].image} 
                          alt={newsArticles[0].title}
                          width="1007"
                          height="1210"
                        />
                      </div>
                    </a>
                    <div className={styles.postText}>
                      <h3 className={styles.postTitle}>
                        <a href={newsArticles[0].link}>
                          {newsArticles[0].title}
                        </a>
                      </h3>
                      <div className={styles.postExcerpt}>
                        <p>{newsArticles[0].excerpt}</p>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* News Grid Section */}
        <NewsGrid />

        <ReadyToWorkSection />
        <Footer />
      </main>
    </>
  );
}
