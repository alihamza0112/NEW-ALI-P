import React, { useState } from 'react';
import styles from '@/styles/LeadershipSection.module.css';

const LeadershipSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const teamMembers = [
    {
      id: 1,
      name: "John Smith",
      title: "Executive Vice President & General Counsel",
      image: "/GettyImages-1197454690.webp",
      quote: "We favorably impact people, families and communities with our work, our projects and our charitable efforts. It's an exciting place to be every day and our opportunities to contribute will grow as we continue to grow around the United States."
    },
    {
      id: 2,
      name: "Manuel Mitchell",
      title: "Chief Financial Officer",
      image: "/pexels-kampus-production-8353832.webp",
      quote: "Wade believes the company's shareholder program is a \"gamechanger\" in the construction industry. Konstruktion is 100% employee-owned, which means employees have the opportunity to invest in their own hard work."
    },
    {
      id: 3,
      name: "Jack Morton",
      title: "Chief Financial Officer",
      image: "/pexels-linkedin-sales-navigator-2182970-1.webp",
      quote: "As owners, we are more accountable to you and more invested in your success. Across all levels of our organization, our experienced, innovative solution providers put our culture of ownership to work for you. When you succeed, we succeed."
    }
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === teamMembers.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? teamMembers.length - 1 : prevIndex - 1
    );
  };

  const currentMember = teamMembers[currentIndex];

  return (
    <section className={`${styles.elementorSection} ${styles.elementorTopSection} ${styles.elementorSectionBoxed} ${styles.elementorSectionHeightDefault}`}>
      <div className={`${styles.elementorContainer} ${styles.elementorColumnGapNo}`}>
        {/* Left Column - Heading */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            <div className={`${styles.elementorElement} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h2 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  Meet our leadership
                </h2>
              </div>
            </div>
            <div className={`${styles.vamtamHasThemeWidgetStyles} ${styles.elementorElement} ${styles.vamtamHasUnderlineAnim} ${styles.elementorWidget} ${styles.elementorWidgetButton}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorButtonWrapper}>
                  <a className={`${styles.elementorButton} ${styles.elementorButtonLink} ${styles.elementorSizeSm}`} href="/vision">
                    <span className={styles.elementorButtonContentWrapper}>
                      <span className={styles.elementorButtonText}>
                        <span className={styles.vamtamBtnText}>Learn more</span>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right Column - Team Member */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol66} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            <div className={`${styles.vamtamHasThemeWidgetStyles} ${styles.elementorElement} ${styles.elementorGrid1} ${styles.elementorPostsThumbnailLeft} ${styles.vamtamHasHrLayout} ${styles.elementorGridTablet1} ${styles.elementorPostsThumbnailMobileTop} ${styles.vamtamNavPosMobileCustom} ${styles.vamtamHasNavOnMobile} ${styles.vamtamNavPosCustom} ${styles.elementorGridMobile1} ${styles.vamtamHasNav} ${styles.vamtamHasTitleUnderlineAnim} ${styles.elementorWidget} ${styles.elementorWidgetGlobal} ${styles.elementorGlobal10925} ${styles.elementorWidgetPosts}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={`${styles.elementorPostsContainer} ${styles.elementorPosts} ${styles.elementorPostsSkinVamtamClassic} ${styles.elementorGrid}`} role="list">
                  
                  {/* Current Team Member */}
                  <article className={`${styles.elementorPost} ${styles.elementorGridItem} ${styles.post10837} ${styles.page} ${styles.typePage} ${styles.statusPublish} ${styles.hasPostThumbnail} ${styles.hentry}`} role="listitem">
                    <a className={styles.elementorPostThumbnailLink} href="#" tabIndex="-1">
                      <div className={styles.elementorPostThumbnail}>
                        <img 
                          decoding="async" 
                          width="798" 
                          height="1038" 
                          src={currentMember.image}
                          className={`${styles.attachmentFull} ${styles.sizeFull} ${styles.wpImage2137} ${styles.entered} ${styles.lazyloaded}`}
                          alt={currentMember.name}
                          data-lazy-srcset={`${currentMember.image} 798w, ${currentMember.image} 231w, ${currentMember.image} 787w, ${currentMember.image} 768w`}
                          data-lazy-sizes="(max-width: 798px) 100vw, 798px"
                          data-lazy-src={currentMember.image}
                          data-ll-status="loaded"
                          sizes="(max-width: 798px) 100vw, 798px"
                          srcSet={`${currentMember.image} 798w, ${currentMember.image} 231w, ${currentMember.image} 787w, ${currentMember.image} 768w`}
                        />
                        <noscript>
                          <img 
                            loading="lazy" 
                            decoding="async" 
                            width="798" 
                            height="1038" 
                            src={currentMember.image}
                            className={`${styles.attachmentFull} ${styles.sizeFull} ${styles.wpImage2137}`}
                            alt={currentMember.name}
                            srcSet={`${currentMember.image} 798w, ${currentMember.image} 231w, ${currentMember.image} 787w, ${currentMember.image} 768w`}
                            sizes="(max-width: 798px) 100vw, 798px"
                          />
                        </noscript>
                      </div>
                    </a>
                    <div className={styles.elementorPostText}>
                      <h3 className={styles.elementorPostTitle}>
                        <a href="#" className="">
                          {currentMember.name}
                        </a>
                      </h3>
                      <div className={styles.elementorPostExcerpt}>
                        <p>
                          <b>{currentMember.title}</b><br />
                          <br />
                          "{currentMember.quote}"
                        </p>
                      </div>
                    </div>
                  </article>
                  
                </div>
                
                {/* Navigation */}
                <div className={styles.vamtamNav}>
                  <span 
                    className={`${styles.vamtamNavBtn} ${styles.vamtamNavBtnPrev} ${currentIndex === 0 ? styles.disabled : ''}`}
                    onClick={prevSlide}
                  >
                    <i className={`${styles.vamtamtheme} ${styles.vamtamThemeArrowLeft}`}></i>
                  </span>
                  <span 
                    className={`${styles.vamtamNavBtn} ${styles.vamtamNavBtnNext} ${currentIndex === teamMembers.length - 1 ? styles.disabled : ''}`}
                    onClick={nextSlide}
                  >
                    <i className={`${styles.vamtamtheme} ${styles.vamtamThemeArrowRight}`}></i>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
