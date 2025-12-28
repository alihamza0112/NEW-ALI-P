import React, { useState, useRef } from 'react';
import styles from '@/styles/InsightsSection.module.css';

const InsightsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const articlesContainerRef = useRef(null);

  const newsArticles = [
    {
      id: 1,
      title: "Winthrop Center Will Be One of the World's Largest Passive House Buildings",
      category: "Innovation",
      image: "https://konstruktion.vamtam.com/wp-content/uploads/2022/11/pexels-pixabay-290275.jpg",
      link: "#"
    },
    {
      id: 2,
      title: "Our Approach to Sustainability",
      category: "Report",
      image: "https://konstruktion.vamtam.com/wp-content/uploads/2022/10/GettyImages-1198057584.jpg",
      link: "#"
    },
    {
      id: 3,
      title: "Corporate Social Responsibility Report 2022",
      category: "Report",
      image: "https://konstruktion.vamtam.com/wp-content/uploads/2022/11/pexels-kindel-media-9800090.jpg",
      link: "#"
    },
    {
      id: 4,
      title: "Solving the Puzzle of Sustainability in Higher Education Construction",
      category: "Community",
      image: "https://konstruktion.vamtam.com/wp-content/uploads/2022/11/pexels-kindel-media-9800090-2.jpg",
      link: "#"
    },
    {
      id: 5,
      title: "Thompson Hollywood Hotel Awarded 'Best Commercial Project' at Pacific Coast",
      category: "Community",
      image: "https://konstruktion.vamtam.com/wp-content/uploads/2022/11/pexels-matheus-viana-2414036.jpg",
      link: "#"
    },
    {
      id: 6,
      title: "Aviation Construction Reaching New Heights",
      category: "Community",
      image: "https://konstruktion.vamtam.com/wp-content/uploads/2022/11/pexels-lilli-waugh-2407196.jpg",
      link: "#"
    },
    {
      id: 7,
      title: "Not One, But Two Air-Rights Projects Rise Over Massachusetts Turnpike in Boston",
      category: "Innovation",
      image: "https://konstruktion.vamtam.com/wp-content/uploads/2022/11/pexels-photoscom-93400-2.jpg",
      link: "#"
    },
    {
      id: 8,
      title: "Virgin Voyages Celebrates Grand Opening of New Terminal V",
      category: "Innovation",
      image: "https://konstruktion.vamtam.com/wp-content/uploads/2022/11/GettyImages-1198057584.jpg",
      link: "#"
    }
  ];

  const visibleArticles = 2; // Show 2 articles at a time horizontally
  const maxIndex = Math.max(0, newsArticles.length - visibleArticles);

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < maxIndex) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const visibleArticlesData = newsArticles.slice(currentIndex, currentIndex + visibleArticles);

  return (
    <>
      <section className={styles.insightsSection}>
        <div className={styles.container}>
          <div className={styles.leftColumn}>
            <div className={`${styles.iconBox} ${styles.animated} ${styles.slideInUp}`}>
              <div className={styles.iconContent}>
                <h5 className={styles.newsLabel}>News</h5>
              </div>
            </div>
            
            <h2 className={`${styles.mainTitle} ${styles.animated} ${styles.fadeIn}`}>
              Insights
            </h2>
            
            <p className={styles.description}>
              Our people are dedicated to finding solutions to every challenge. 
              That spirit makes for some great stories.
            </p>
          </div>

          <div className={styles.rightColumn}>
            <div className={styles.articlesContainer} ref={articlesContainerRef}>
              <div className={styles.articlesGrid}>
                {visibleArticlesData.map((article) => (
                  <article key={article.id} className={styles.article}>
                    <a href={article.link} className={styles.thumbnailLink}>
                      <div className={styles.thumbnail}>
                        <img
                          src={article.image}
                          alt={article.title}
                          className={styles.articleImage}
                        />
                      </div>
                    </a>
                    
                    <div className={styles.metaData}>
                      <div className={styles.category}>
                        <a href="#" rel="category tag">{article.category}</a>
                      </div>
                    </div>
                    
                    <div className={styles.articleText}>
                      <h4 className={styles.articleTitle}>
                        <a href={article.link} className={styles.titleLink}>
                          {article.title}
                        </a>
                      </h4>
                    </div>
                  </article>
                ))}
              </div>

              {/* Navigation */}
              <div className={styles.navigation}>
                <button
                  className={`${styles.navBtn} ${styles.navPrev} ${currentIndex === 0 ? styles.disabled : ''}`}
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous articles"
                >
                  <i>←</i>
                </button>
                <button
                  className={`${styles.navBtn} ${styles.navNext} ${currentIndex >= maxIndex ? styles.disabled : ''}`}
                  onClick={handleNext}
                  disabled={currentIndex >= maxIndex}
                  aria-label="Next articles"
                >
                  <i>→</i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>


    </>
  );
};

export default InsightsSection;