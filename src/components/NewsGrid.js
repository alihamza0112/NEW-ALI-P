import React from 'react';
import styles from '@/styles/NewsGrid.module.css';

const NewsGrid = () => {
  const newsItems = [
    {
      id: 1,
      title: "Our aproach to to Sustainability",
      image: "/GettyImages-1198057584.webp",
      category: "Report",
      link: "#"
    },
    {
      id: 2,
      title: "Corporate Social Responsibility Report 2022",
      image: "/pexels-kindel-media-9800090.webp",
      category: "Report",
      link: "#"
    },
    {
      id: 3,
      title: "Solving the puzzle of sustainability in higher education construction",
      image: "/pexels-kindel-media-9800090-2.webp",
      category: "Community",
      link: "#"
    },
    {
      id: 4,
      title: "Thompson Hollywood Hotel Awarded 'Best Commercial Project' at Pacific Coast",
      image: "/pexels-matheus-viana-2414036.webp",
      category: "Community",
      link: "#"
    },
    {
      id: 5,
      title: "Aviation Construction Reaching New Heights",
      image: "/pexels-lilli-waugh-2407196.webp",
      category: "Community",
      link: "#"
    },
    {
      id: 6,
      title: "Solving the puzzle of sustainability in higher education construction",
      image: "/pexels-chait-goli-2088233.webp",
      category: "Community",
      link: "#"
    },
    {
      id: 7,
      title: "Not One, But Two Air-Rights Projects Rise Over Massachusetts Turnpike in Boston",
      image: "/pexels-photoscom-93400-2.webp",
      category: "Innovation",
      link: "#"
    },
    {
      id: 8,
      title: "Virgin Voyages Celebrates Grand Opening of New Terminal V",
      image: "/GettyImages-1198057584.webp",
      category: "Innovation",
      link: "#"
    },
    {
      id: 9,
      title: "BU's Jenga Building is Coming Together Over the Charles River",
      image: "/pexels-mantas-sinkevicius-1106476-1.webp",
      category: "Innovation",
      link: "#"
    }
  ];

  return (
    <section className={styles.newsGridSection}>
      <div className={styles.elementorContainer}>
        <div className={styles.elementorColumn}>
          <div className={styles.elementorWidgetWrap}>
            <div className={styles.postsContainer}>
              {newsItems.map((item) => (
                <article key={item.id} className={styles.newsPost}>
                  <a className={styles.thumbnailLink} href={item.link} tabIndex="-1">
                    <div className={styles.thumbnail}>
                      <img 
                        src={item.image} 
                        alt={item.title}
                        width="674"
                        height="806"
                      />
                    </div>
                  </a>
                  <div className={styles.postMetaData}>
                    <div className={styles.postCategories}>
                      <a href={`/category/${item.category.toLowerCase()}`}>{item.category}</a>
                    </div>
                  </div>
                  <div className={styles.postText}>
                    <h3 className={styles.postTitle}>
                      <a href={item.link}>{item.title}</a>
                    </h3>
                  </div>
                </article>
              ))}
            </div>
            <div className={styles.loadMoreWrapper}>
              <a href="#" className={styles.loadMoreButton}>
                <span className={styles.buttonText}>Load More</span>
                <span className={styles.buttonSpinner}>
                  <i className="fas fa-spinner"></i>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsGrid;
