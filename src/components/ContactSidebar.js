import React from 'react';
import styles from '@/styles/ContactSidebar.module.css';

const ContactSidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div className={styles.overlay} onClick={onClose}></div>
      )}
      
      {/* Sidebar */}
      <div className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <button className={styles.closeButton} onClick={onClose}>
          ×
        </button>
        
        <div className={styles.sidebarContent}>
          {/* Office Image */}
          <div className={styles.imageSection}>
            <img 
              src="/pexels-pixabay-290275.webp"
              alt="Office"
              className={styles.officeImage}
            />
          </div>
          
          {/* Office Section */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Office</h3>
            
            <div className={styles.addressSection}>
              <a 
                href="https://goo.gl/maps/27bRj8KkjuGb9oCEA" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.addressLink}
              >
                Dattner Architects 498<br/>
                Seventh Ave<br/>
                20th Floor<br/>
                New York, NY 10018
              </a>
            </div>
            
            <div className={styles.contactLinks}>
              <a href="tel:+12122472660" className={styles.contactButton}>
                212.247.2660
              </a>
              <a href="mailto:info@konstruktion.com" className={styles.contactButton}>
                info@konstruktion.com
              </a>
            </div>
          </div>
          
          {/* Divider */}
          <div className={styles.divider}></div>
          
          {/* Project Section */}
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Got a project in mind?</h3>
            
            <a href="/contact/" className={styles.projectButton}>
              LET'S TALK
            </a>
          </div>
          
          {/* Social Links */}
          <div className={styles.socialSection}>
            <div className={styles.socialLinks}>
              <a 
                href="https://www.facebook.com/architecturestudio.us" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                .Facebook
              </a>
              <a 
                href="https://www.linkedin.com/company/studios-architecture" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                .Linkedin
              </a>
              <a 
                href="https://www.instagram.com/studiosarchitecture/?hl=en" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.socialLink}
              >
                .Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactSidebar;
