import React, { useEffect, useRef } from 'react';
import styles from '@/styles/ProjectDetailPage.module.css';

const ProjectDetailPage = () => {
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
    <>
      {/* Hero Section with Background Image */}
      <section className={styles.heroSection}>
        <div className={styles.heroContainer}>
          {/* Background image is set via CSS */}
        </div>
      </section>

      {/* Project Information Section */}
      <section ref={sectionRef} className={styles.projectInfoSection}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            {/* Left Column - Project Details */}
            <div className={styles.leftColumn}>
              <div className={styles.projectDetails}>
                <div className={styles.detailItem}>
                  <div className={styles.detailLabel}>Client</div>
                </div>
                <div className={styles.detailItem}>
                  <h4 className={styles.detailValue}>Cadillac Fairview Corporation Limited</h4>
                </div>
                
                <div className={styles.spacer}></div>
                
                <div className={styles.detailItem}>
                  <div className={styles.detailLabel}>Sector</div>
                </div>
                <div className={styles.detailItem}>
                  <h4 className={styles.detailValue}>Buildings</h4>
                </div>
                
                <div className={styles.spacer}></div>
                
                <div className={styles.detailItem}>
                  <div className={styles.detailLabel}>Location</div>
                </div>
                <div className={styles.detailItem}>
                  <h4 className={styles.detailValue}>New York, NY</h4>
                </div>
              </div>
            </div>

            {/* Right Column - Project Title and Description */}
            <div className={styles.rightColumn}>
              <div className={styles.projectContent}>
                <h2 className={styles.projectTitle}>Station Home</h2>
                <div className={styles.projectDescription}>
                  <p>
                    A premiere address in Toronto's Financial District, 160 Front Street West is a 46-story structural steel-framed commercial office tower designed to add a distinctive silhouette to the City's skyline. Although complex, PCL's in-house building envelope experts optimized design and constructability of the curved cladding that wraps all four exterior walls and integrates the heritage masonry of the 70-year-old, six-story building previously located on the site.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Images Section */}
      <section className={styles.projectImagesSection}>
        <div className={styles.container}>
          <div className={styles.imagesWrapper}>
            <div className={styles.imageColumn}>
              <div className={styles.imageWrapper}>
                <img 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/09/GettyImages-90201136-1-836x1024.jpg"
                  alt="Station Home Project"
                  className={styles.projectImage}
                  style={{marginTop: "-40px"}}
                  width="836"
                  height="1024"
                />
              </div>
            </div>
            <div className={styles.imageColumn}>
              <div className={styles.spacer}></div>
              <div className={styles.imageWrapper}>
                <figure className={styles.imageFigure}>
                  <img 
                    src="https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-roberto-hund-5356262-3-836x1024.jpg"
                    alt="Station Home Project Detail"
                    className={styles.projectImage}
                    width="836"
                    height="1024"
                  />
                  <figcaption className={styles.imageCaption}>
                    160 Front Street West is designed to add a distinctive silhouette to the City's skyline.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details Section */}
      <section className={styles.projectDetailsSection}>
        <div className={styles.container}>
          <div className={styles.contentWrapper}>
            <div className={styles.leftColumn}>
              <div className={styles.spacer}></div>
              <div className={styles.projectText}>
                <p>
                  Offering 1.2 million square feet of office space, over 12,000 square feet of retail space and 339 parking stalls, 160 Front Street West is slated for completion in late 2023.
                </p>
              </div>
              <div className={styles.spacer}></div>
            </div>
            <div className={styles.rightColumn}>
              {/* Empty column for layout */}
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Image Section */}
      <section className={styles.fullWidthImageSection}>
        <div className={styles.container}>
          <div className={styles.fullWidthImageWrapper}>
            <img 
              src="https://konstruktion.vamtam.com/wp-content/uploads/2022/09/GettyImages-90201137-2.jpg"
              alt="Station Home Project Overview"
              className={styles.fullWidthImage}
              width="2497"
              height="1278"
            />
          </div>
        </div>
      </section>

      {/* Project Images with Text Section */}
      <section className={`${styles.elementorSection} ${styles.elementorTopSection} ${styles.elementorReverseMobile}`}>
        <div className={styles.elementorContainer}>
          {/* Left Column */}
          <div className={styles.elementorColumn50}>
            <div className={styles.elementorWidgetWrap}>
              {/* Spacer */}
              <div className={styles.elementorSpacer}>
                <div className={styles.elementorSpacerInner}></div>
              </div>
              
              {/* Image with Caption */}
              <div className={styles.elementorWidgetImage}>
                <figure className={styles.wpCaption}>
                  <img 
                    decoding="async" 
                    width="836" 
                    height="1024" 
                    src="https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632156-836x1024.jpg"
                    className={styles.attachmentLarge}
                    alt=""
                    sizes="(max-width: 836px) 100vw, 836px"
                    srcSet="https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632156-836x1024.jpg 836w, https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632156-245x300.jpg 245w, https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632156-768x941.jpg 768w, https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632156.jpg 1066w"
                  />
                  <figcaption className={styles.widgetImageCaption}>
                    160 Front Street West includes over 12,000 square feet of retail space and 339 parking stalls.
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className={styles.elementorColumn50}>
            <div className={styles.elementorWidgetWrap}>
              {/* Spacer */}
              <div className={styles.elementorSpacer}>
                <div className={styles.elementorSpacerInner}></div>
              </div>
              
              {/* Text Content */}
              <div className={styles.elementorWidgetText}>
                <p>
                  Engaging customized SMART building and construction technologies developed by PCL, we are implementing our award-winning Job Site Insights™ (JSI) and Eddy Solutions™ sensor technologies on this project including, for example, concrete curing sensors that accelerate pour cycle times and reduce project costs. Together with Cadillac Fairview, PCL is constructing to LEED® Platinum and WELL Building Standards and – once operational – 160 Front will embrace Cadillac Fairview's award-winning "Green at Work" program that harnesses leading global practices to integrate sustainability into property management and operations.
                </p>
              </div>

              {/* Spacer */}
              <div className={styles.elementorSpacer}>
                <div className={styles.elementorSpacerInner}></div>
              </div>

              {/* Second Image */}
              <div className={styles.elementorWidgetImage}>
                <img 
                  decoding="async" 
                  width="836" 
                  height="1024" 
                  src="https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632160-836x1024.jpg"
                  className={styles.attachmentLarge}
                  alt=""
                  sizes="(max-width: 836px) 100vw, 836px"
                  srcSet="https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632160-836x1024.jpg 836w, https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632160-245x300.jpg 245w, https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632160-768x941.jpg 768w, https://konstruktion.vamtam.com/wp-content/uploads/2022/09/pexels-aday-turar-9632160.jpg 1066w"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Section */}
      <section className={styles.navigationSection}>
        <div className={styles.navigationContainer}>
          <div className={styles.navigationWrapper}>
            <div className={styles.prevLink}>
              <a href="/project-detail">
                <span className={styles.arrowWrapper} style={{fontSize:"60px" , lineHeight:"0.2px"}}>
                  ←
                  <span className={styles.screenOnly}>Prev</span>
                </span>
                <span className={styles.linkContent}>
                  <span className={styles.navLabel}>Previous</span>
                  <span className={styles.navTitle}>Railcar Factory</span>
                </span>
              </a>
            </div>

            <div className={styles.separator}></div>

            <div className={styles.nextLink}>
              <a href="/project-detail">
                <span className={styles.linkContent}>
                  <span className={styles.navLabel}>Next</span>
                  <span className={styles.navTitle}>One Thousand Museum</span>
                </span>
                <span className={styles.arrowWrapper} style={{fontSize:"60px" , lineHeight:"0.2px"}}>
                  →
                  <span className={styles.screenOnly}>Next</span>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ProjectDetailPage;
