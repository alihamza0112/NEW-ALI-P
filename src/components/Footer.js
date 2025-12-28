import React from 'react';
import styles from '@/styles/Footer.module.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          {/* Logo Section */}
          <div className={styles.logoSection}>
            <a href="/" className={styles.logoLink}>
              <div className={styles.logoIcon}>
                <div className={styles.logoWrapper}>
                  <h4 className="cursor-pointer">Virtualtry.shop</h4>
                </div>
              </div>
            </a>
          </div>

          {/* Contact Information Sections */}
          <div className={styles.contactSection}>
            {/* New York */}
            <div className={styles.contactColumn}>
              <h3 className={styles.locationTitle}>NEW YORK</h3>
              <div className={styles.contactInfo}>
                <p>360 Lexington Avenue, 2nd Floor</p>
                <p>New York, NY 10017</p>
                <p><a href="tel:+12128494800">212.849.4800</a></p>
                <p><a href="mailto:info@virtualtry.shop">info@virtualtry.shop</a></p>
              </div>
            </div>

            {/* Miami, FL */}
            <div className={styles.contactColumn}>
              <h3 className={styles.locationTitle}>MIAMI, FL</h3>
              <div className={styles.contactInfo}>
                <p>One Biscayne Tower, Suite #2700,</p>
                <p>2 South Biscayne Boulevard</p>
                <p><a href="tel:+12128494800">212.849.4800</a></p>
                <p><a href="mailto:info@virtualtry.shop">info@virtualtry.shop</a></p>
              </div>
            </div>

            {/* New Jersey */}
            <div className={styles.contactColumn}>
              <h3 className={styles.locationTitle}>NEW JERSEY</h3>
              <div className={styles.contactInfo}>
                <p>One Evertrust Plaza, Suite 306</p>
                <p>Jersey City, NJ 07302</p>
                <p><a href="tel:+12128494800">212.849.4800</a></p>
                <p><a href="mailto:info@virtualtry.shop">info@virtualtry.shop</a></p>
              </div>
            </div>

            {/* Washington DC */}
            <div className={styles.contactColumn}>
              <h3 className={styles.locationTitle}>WASHINGTON DC</h3>
              <div className={styles.contactInfo}>
                <p>1250 I Street, NW, Suite 900</p>
                <p>Washington, DC 20005</p>
                <p><a href="tel:+12128494800">212.849.4800</a></p>
                <p><a href="mailto:info@virtualtry.shop">info@virtualtry.shop</a></p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Navigation Section Below Footer */}
      <section className={styles.navigationSection}>
        <div className={styles.navigationContainer}>
          <div className={styles.navigationColumn}>
            <a href="/projects/" className={styles.navigationButton}>
              <span className={styles.navigationText}>PROJECTS</span>
            </a>
          </div>
          
          <div className={styles.navigationColumn}>
            <a href="/history/" className={styles.navigationButton}>
              <span className={styles.navigationText}>HISTORY</span>
            </a>
          </div>
          
          <div className={styles.navigationColumn}>
            <a href="/vision/" className={styles.navigationButton}>
              <span className={styles.navigationText}>VISION</span>
            </a>
          </div>
          
          <div className={styles.navigationColumn}>
            <a href="/leadership/" className={styles.navigationButton}>
              <span className={styles.navigationText}>LEADERSHIP</span>
            </a>
          </div>
          
          <div className={styles.navigationColumn}>
            <a href="/careers/" className={styles.navigationButton}>
              <span className={styles.navigationText}>CAREERS</span>
            </a>
          </div>
        </div>
      </section>

      {/* Bottom Footer Section */}
      <section className={styles.bottomFooterSection}>
        <div className={styles.bottomFooterContainer}>
          {/* Left Column - Copyright */}
          <div className={styles.bottomFooterColumn}>
            <div className={styles.copyrightText}>©2025</div>
            <a href="https://vamtam.com/" target="_blank" className={styles.vamtamLink}>
              <span className={styles.vamtamText}>Vamtam. All rights reserved.</span>
            </a>
          </div>

          {/* Middle Column - Social Media */}
          <div className={styles.bottomFooterColumn}>
            <nav className={styles.socialNav}>
              <ul className={styles.socialNavList}>
                <li className={styles.socialNavItem}>
                  <a href="https://www.facebook.com/architecturestudio.us" target="_blank" className={styles.socialNavLink}>
                    <span className={styles.socialNavText}>Facebook</span>
                  </a>
                </li>
                <li className={styles.socialNavItem}>
                  <a href="https://www.linkedin.com/company/studios-architecture" target="_blank" className={styles.socialNavLink}>
                    <span className={styles.socialNavText}>Linkedin</span>
                  </a>
                </li>
                <li className={styles.socialNavItem}>
                  <a href="https://www.instagram.com/studiosarchitecture/?hl=en" target="_blank" className={styles.socialNavLink}>
                    <span className={styles.socialNavText}>Instagram</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Right Column - Policy Links */}
          <div className={styles.bottomFooterColumn}>
            <nav className={styles.policyNav}>
              <ul className={styles.policyNavList}>
                <li className={styles.policyNavItem}>
                  <a href="/terms-and-conditions/" className={styles.policyNavLink}>
                    <span className={styles.policyNavText}>Terms and Conditions</span>
                  </a>
                </li>
                <li className={styles.policyNavItem}>
                  <a href="/privacy-policy/" className={styles.policyNavLink}>
                    <span className={styles.policyNavText}>Privacy Policy</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Back to Top Button */}
        <div className={styles.backToTopButton}>
          <a href="#top" className={styles.backToTopLink} onClick={scrollToTop}>
            <span className={styles.backToTopIcon}>
              <i className="vamtamtheme- vamtam-theme-minus"></i>
            </span>
            <span className={styles.backToTopText}>Back to top</span>
          </a>
        </div>
      </section>
    </>
  );
};

export default Footer;