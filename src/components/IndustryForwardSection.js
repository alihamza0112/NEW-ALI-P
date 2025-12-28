import React, { useState, useEffect, useRef } from 'react';
import styles from '@/styles/IndustryForwardSection.module.css';

const IndustryForwardSection = ({ hideButton = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const sectionRef = useRef(null);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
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

  // Handle image loading
  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  // Handle image error
  const handleImageError = (e) => {
    console.error('Image failed to load:', e);
    // Set a fallback or placeholder
    e.target.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  };

  // Handle button click with analytics
  const handleContactClick = (e) => {
    // Add analytics tracking here if needed
    console.log('Contact button clicked');
    
    // Smooth scroll to contact section or redirect
    // You can customize this based on your routing setup
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleContactClick(e);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className={`${styles.industryForwardSection} ${isVisible ? styles.visible : ''}`}
      aria-label="Industry Forward Section"
    >
      <div className={styles.container}>
        <div className={styles.contentWrapper}>
          {/* Left Column - Image */}
          <div className={styles.leftColumn}>
            <div className={styles.industryImageWrapper}>
              <img 
                src="https://konstruktion.vamtam.com/wp-content/uploads/2022/10/pexels-mikael-blomkvist-8961031.jpg"
                alt="Professional construction workers collaborating at a modern construction site"
                className={`${styles.industryImage} ${imageLoaded ? styles.loaded : ''}`}
                width="800"
                height="600"
                loading="lazy"
                onLoad={handleImageLoad}
                onError={handleImageError}
                decoding="async"
              />
            </div>
          </div>
          
          {/* Right Column - Content */}
          <div className={styles.rightColumn}>
            <div className={styles.elementorWidgetWrap}>
              {/* First Spacer */}
              <div className={styles.elementorSpacer} aria-hidden="true">
                <div className={styles.elementorSpacerInner}></div>
              </div>
              
              {/* Vision for Future Section */}
              <div className={styles.elementorHeading}>
                <h2 
                  className={styles.elementorHeadingTitle}
                  tabIndex="0"
                  role="heading"
                  aria-level="2"
                >
                  Pushing the Industry Forward
                </h2>
              </div>
              
              {/* First Text Content */}
              <div className={styles.elementorTextEditor}>
                <p>
                  At Konstruktion, we are passionate about driving value into every project we undertake. We continue to challenge our people, projects and the industry. By being forward-thinking, we are continually finding new ways to deliver success for our clients and stakeholders.
                </p>
              </div>
              
              {/* Second Spacer */}
              <div className={styles.elementorSpacer} aria-hidden="true">
                <div className={styles.elementorSpacerInner}></div>
              </div>
              
              {/* Innovative Section */}
              <div className={styles.elementorHeading}>
                <h2 
                  className={styles.elementorHeadingTitle}
                  tabIndex="0"
                  role="heading"
                  aria-level="2"
                >
                  Quality Assurance
                </h2>
              </div>
              
              {/* Second Text Content */}
              <div className={styles.elementorTextEditor}>
                <p>
                  Konstruktion's culture of quality is built into everything we do and begins with personal accountability from our employee-owners. Successful quality projects demonstrate our culture that embraces clear communication, strong problem-solving, and a relentless focus on creating strong relationships. We work with you from project start-up through completion to ensure your expectations are delivered and the final project meets all your needs.
                </p>
              </div>
              
              {/* Third Spacer */}
              <div className={styles.elementorSpacer} aria-hidden="true">
                <div className={styles.elementorSpacerInner}></div>
              </div>
              
              {/* Flexible Section */}
              <div className={styles.elementorHeading}>
                <h2 
                  className={styles.elementorHeadingTitle}
                  tabIndex="0"
                  role="heading"
                  aria-level="2"
                >
                  Tracking Project Trends
                </h2>
              </div>
              
              {/* Third Text Content */}
              <div className={styles.elementorTextEditor}>
                <p>
                  From smart sensors to comprehensive integrated project analytics, we track and trend progress, quality, safety and more. This data allows us to understand the immediate and potential impacts of items and provides a simple means of examining complex data, provide you with options, and resolve challenges before they become issues.
                </p>
              </div>
              
              {/* Contact Button */}
              {!hideButton && (
                <>
                  <div className={styles.elementorButton}>
                    <div className={styles.elementorButtonWrapper}>
                      <a 
                        href="/vision" 
                        className={styles.elementorButtonLink}
                        onClick={handleContactClick}
                        onKeyDown={handleKeyDown}
                        role="button"
                        aria-label="Contact us to learn more about our services"
                        tabIndex="0"
                      >
                        <span className={styles.elementorButtonContentWrapper}>
                          <span className={styles.elementorButtonText}>
                            <span className={styles.vamtamBtnText}>Learn more</span>
                          </span>
                        </span>
                      </a>
                    </div>
                  </div>
                  
                  {/* Fourth Spacer */}
                  <div className={styles.elementorSpacer} aria-hidden="true">
                    <div className={styles.elementorSpacerInner}></div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
      

    </section>
  );
};

export default IndustryForwardSection;