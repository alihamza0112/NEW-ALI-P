import React, { useEffect, useRef } from 'react';
import styles from '@/styles/WhoWeAreSection.module.css';
import CommitmentSection from './CommitmentSection';

const WhoWeAreSection = () => {
  const sectionRef = useRef(null);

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.whoWeAreSection}>
      <div className={styles.container}>
        {/* Left Column - Who We Are Section */}
        <div className={styles.leftColumn}>
          <div className={styles.widgetWrap}>
            
            {/* Icon Box Widget - Who We Are */}
            <div className={`${styles.iconBoxWidget} ${styles.slideInUp}`}>
              <div className={styles.widgetContainer}>
                <div className={styles.iconBoxWrapper}>
                  
                  {/* Icon */}
                  <div className={styles.iconBoxIcon}>
                    <span className={styles.icon}>

                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className={styles.iconBoxContent}>
                    <span className={styles.iconBoxTitle}>
                      <span>Who We Are</span>
                    </span>
                  </div>
                  
                </div>
              </div>
            </div>

            {/* Heading Widget */}
            <div className={styles.headingWidget}>
              <div className={styles.widgetContainer}>
                <h3 className={styles.headingTitle}>
                  We're problem-solvers with focus. Project managers with purpose. Team players with one goal in mind: To deliver your project on time, on budget, and on vision.
                </h3>
              </div>
            </div>

            {/* Image Widget */}
            <div className={styles.imageWidget}>
              <div className={styles.widgetContainer}>
                <img 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/11/pexels-mart-production-7222312-837x1024.jpg"
                  alt="Modern Building"
                  className={styles.leftImage}
                  width="837"
                  height="1024"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - New Section */}
        <div className={styles.rightColumn}>
          <div className={styles.widgetWrap}>
            
            {/* Text Editor Widget */}
            <div className={`${styles.textEditorWidget} ${styles.elementorElementBca4b47}`}>
              <div className={styles.widgetContainer}>
                <p>
                  We achieve this success without ever compromising our values by providing quality construction practices, effective communication, and a deep understanding of the building environment. Our long history in New York City and the Tri-State area enables us to navigate agencies and regulations with ease and to anticipate issues before they become problems. This experience ensures that each project is completed seamlessly and responsibly.
                </p>
                <p>
                  As a commercial construction company, we support New York City's businesses today and inspire what's yet to come tomorrow. At Konstruction, we help every client see their vision come to life.
                </p>
              </div>
            </div>

            {/* Button Widget */}
            <div className={`${styles.buttonWidget} ${styles.elementorElement5d34636} ${styles.vamtamHasThemeWidgetStyles} ${styles.vamtamHasUnderlineAnim}`}>
              <div className={styles.widgetContainer}>
                <div className={styles.elementorButtonWrapper}>
                  <a className={styles.elementorButton} href="https://konstruktion.vamtam.com/history/">
                    <span className={styles.elementorButtonContentWrapper}>
                      <span className={styles.elementorButtonText}>
                        <span className={styles.vamtamBtnText}>Our History</span>
                      </span>
                    </span>
                  </a>
                </div>
              </div>
            </div>

            {/* Image Widget */}
            <div className={`${styles.imageWidget} ${styles.elementorElement61e5c4c}`}>
              <div className={styles.widgetContainer}>
                <img 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/11/pexels-mikael-blomkvist-8961130-793x1024.jpg"
                  alt="Construction Workers"
                  className={styles.rightImage}
                  width="793"
                  height="1024"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Commitment Section - Integrated with OUR IMPACT */}
      <CommitmentSection />
    </section>
  );
};

export default WhoWeAreSection;
