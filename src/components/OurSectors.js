import React from 'react';
import styles from '@/styles/OurSectors.module.css';

const OurSectors = () => {
  // Detailed Building Icon (matching your reference)
  const BuildingIcon = () => (
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main tall building */}
      <rect x="15" y="25" width="25" height="65" stroke="black" strokeWidth="2" fill="none"/>
      {/* Side building */}
      <rect x="40" y="40" width="20" height="50" stroke="black" strokeWidth="2" fill="none"/>
      {/* Smaller building */}
      <rect x="60" y="50" width="15" height="40" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Windows for main building */}
      <rect x="18" y="30" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="25" y="30" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="32" y="30" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="18" y="38" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="25" y="38" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="32" y="38" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="18" y="46" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="25" y="46" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="32" y="46" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="18" y="54" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="25" y="54" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="32" y="54" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="18" y="62" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="25" y="62" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="32" y="62" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="18" y="70" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="25" y="70" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="32" y="70" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="18" y="78" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="25" y="78" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="32" y="78" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      {/* Windows for side building */}
      <rect x="43" y="45" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="48" y="45" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="54" y="45" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="43" y="52" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="48" y="52" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="54" y="52" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="43" y="59" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="48" y="59" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="54" y="59" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="43" y="66" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="48" y="66" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="54" y="66" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="43" y="73" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="48" y="73" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="54" y="73" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="43" y="80" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="48" y="80" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="54" y="80" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      {/* Windows for small building */}
      <rect x="63" y="55" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="55" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="63" y="60" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="60" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="63" y="65" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="65" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="63" y="70" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="70" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="63" y="75" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="75" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="63" y="80" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="80" width="2" height="2" stroke="black" strokeWidth="1" fill="none"/>
      
      {/* Door */}
      <rect x="27" y="82" width="6" height="8" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Lines on side of building */}
      <line x1="77" y1="30" x2="77" y2="80" stroke="black" strokeWidth="1"/>
      <line x1="79" y1="32" x2="79" y2="78" stroke="black" strokeWidth="1"/>
      <line x1="81" y1="34" x2="81" y2="76" stroke="black" strokeWidth="1"/>
      <line x1="83" y1="36" x2="83" y2="74" stroke="black" strokeWidth="1"/>
    </svg>
  );

  // Detailed Bridge Icon (matching your reference)
  const BridgeIcon = () => (
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Bridge towers */}
      <rect x="20" y="30" width="4" height="40" stroke="black" strokeWidth="2" fill="none"/>
      <rect x="76" y="30" width="4" height="40" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Tower tops */}
      <rect x="18" y="30" width="8" height="4" stroke="black" strokeWidth="2" fill="none"/>
      <rect x="74" y="30" width="8" height="4" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Main bridge deck */}
      <rect x="20" y="65" width="60" height="3" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Main suspension cables */}
      <path d="M 22 30 Q 50 20 78 30" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Vertical suspension cables */}
      <line x1="28" y1="32" x2="28" y2="65" stroke="black" strokeWidth="1"/>
      <line x1="34" y1="30" x2="34" y2="65" stroke="black" strokeWidth="1"/>
      <line x1="40" y1="29" x2="40" y2="65" stroke="black" strokeWidth="1"/>
      <line x1="46" y1="28" x2="46" y2="65" stroke="black" strokeWidth="1"/>
      <line x1="50" y1="28" x2="50" y2="65" stroke="black" strokeWidth="1"/>
      <line x1="54" y1="28" x2="54" y2="65" stroke="black" strokeWidth="1"/>
      <line x1="60" y1="29" x2="60" y2="65" stroke="black" strokeWidth="1"/>
      <line x1="66" y1="30" x2="66" y2="65" stroke="black" strokeWidth="1"/>
      <line x1="72" y1="32" x2="72" y2="65" stroke="black" strokeWidth="1"/>
      
      {/* Bridge supports under deck */}
      <line x1="30" y1="68" x2="30" y2="75" stroke="black" strokeWidth="1"/>
      <line x1="40" y1="68" x2="40" y2="75" stroke="black" strokeWidth="1"/>
      <line x1="50" y1="68" x2="50" y2="75" stroke="black" strokeWidth="1"/>
      <line x1="60" y1="68" x2="60" y2="75" stroke="black" strokeWidth="1"/>
      <line x1="70" y1="68" x2="70" y2="75" stroke="black" strokeWidth="1"/>
      
      {/* Ground line */}
      <line x1="15" y1="75" x2="85" y2="75" stroke="black" strokeWidth="1"/>
    </svg>
  );

  // Detailed Factory Icon (matching your reference)
  const FactoryIcon = () => (
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main factory building */}
      <rect x="20" y="40" width="40" height="35" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Side building */}
      <rect x="60" y="50" width="20" height="25" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Smokestack */}
      <rect x="68" y="25" width="6" height="25" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Factory windows - main building */}
      <rect x="25" y="45" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="31" y="45" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="37" y="45" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="43" y="45" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="49" y="45" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="25" y="52" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="31" y="52" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="37" y="52" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="43" y="52" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="49" y="52" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="25" y="59" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="31" y="59" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="37" y="59" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="43" y="59" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="49" y="59" width="4" height="4" stroke="black" strokeWidth="1" fill="none"/>
      
      {/* Side building windows */}
      <rect x="63" y="55" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="55" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="73" y="55" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="63" y="60" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="60" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="73" y="60" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      <rect x="63" y="65" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="67" y="65" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      <rect x="73" y="65" width="3" height="3" stroke="black" strokeWidth="1" fill="none"/>
      
      {/* Main door */}
      <rect x="30" y="67" width="8" height="8" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Loading dock */}
      <rect x="12" y="60" width="8" height="15" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Smoke from chimney */}
      <path d="M 71 25 Q 74 20 77 25" stroke="black" strokeWidth="1" fill="none"/>
      <path d="M 71 22 Q 73 17 76 22" stroke="black" strokeWidth="1" fill="none"/>
      <path d="M 71 19 Q 75 14 78 19" stroke="black" strokeWidth="1" fill="none"/>
      
      {/* Storage tanks */}
      <circle cx="15" cy="45" r="8" stroke="black" strokeWidth="2" fill="none"/>
      <circle cx="85" cy="60" r="6" stroke="black" strokeWidth="2" fill="none"/>
      
      {/* Conveyor belt */}
      <line x1="40" y1="35" x2="60" y2="35" stroke="black" strokeWidth="2"/>
      <line x1="42" y1="37" x2="58" y2="37" stroke="black" strokeWidth="1"/>
      
      {/* Support pillars */}
      <line x1="45" y1="35" x2="45" y2="40" stroke="black" strokeWidth="1"/>
      <line x1="55" y1="35" x2="55" y2="40" stroke="black" strokeWidth="1"/>
    </svg>
  );

  return (
    <section className={styles.ourSectorsSection}>
      <div className={styles.elementorContainer}>
        <div className={styles.elementorColumn}>
          <div className={styles.elementorWidgetWrap}>
            <div className={styles.elementorElement}>
              <div className={styles.elementorWidgetContainer}>
                <h2 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  Our sectors
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className={styles.sectorsContainer}>
        {/* Buildings Column */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33} ${styles.elementorTopColumn} ${styles.buildingsColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            <div className={`${styles.elementorElement} ${styles.elementorViewDefault} ${styles.elementorPositionTop} ${styles.elementorMobilePositionTop} ${styles.elementorWidget} ${styles.elementorWidgetIconBox}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorIconBoxWrapper}>
                  <div className={styles.elementorIconBoxIcon}>
                    <span className={styles.elementorIcon}>
                      <BuildingIcon />
                    </span>
                  </div>
                  <div className={styles.elementorIconBoxContent}>
                    <h4 className={styles.elementorIconBoxTitle}>
                      <span>Buildings</span>
                    </h4>
                    <p className={styles.elementorIconBoxDescription}>
                      We offers substantial construction experience, competitive pricing, financial strength, integrity and a commitment to your project that is supported by a foundation of quality and workplace safety.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Tags as individual heading widgets */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/residential/">Residential</a>
                </h6>
              </div>
            </div>
            
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/houses/">Houses</a>
                </h6>
              </div>
            </div>
            
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/business/">Business</a>
                </h6>
              </div>
            </div>
          </div>
        </div>

        {/* Civil Infrastructure Column */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            <div className={`${styles.elementorElement} ${styles.elementorViewDefault} ${styles.elementorPositionTop} ${styles.elementorMobilePositionTop} ${styles.elementorWidget} ${styles.elementorWidgetIconBox}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorIconBoxWrapper}>
                  <div className={styles.elementorIconBoxIcon}>
                    <span className={styles.elementorIcon}>
                      <BridgeIcon />
                    </span>
                  </div>
                  <div className={styles.elementorIconBoxContent}>
                    <h4 className={styles.elementorIconBoxTitle}>
                      <span>Civil Infrastructure</span>
                    </h4>
                    <p className={styles.elementorIconBoxDescription}>
                      The geographical diversity, project complexity and public nature of civil work results in an exceptionally challenging industry that demands a high level of technical construction expertise.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Tags as individual heading widgets */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/hospitality/">Hospitality</a>
                </h6>
              </div>
            </div>
            
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/public-buildings/">Public Buildings</a>
                </h6>
              </div>
            </div>
            
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/museum/">Museum</a>
                </h6>
              </div>
            </div>
            
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/hospitals/">Hospitals</a>
                </h6>
              </div>
            </div>
          </div>
        </div>

        {/* Heavy Industrial Column */}
        <div className={`${styles.elementorColumn} ${styles.elementorCol33} ${styles.elementorTopColumn}`}>
          <div className={`${styles.elementorWidgetWrap} ${styles.elementorElementPopulated}`}>
            <div className={`${styles.elementorElement} ${styles.elementorViewDefault} ${styles.elementorPositionTop} ${styles.elementorMobilePositionTop} ${styles.elementorWidget} ${styles.elementorWidgetIconBox}`}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorIconBoxWrapper}>
                  <div className={styles.elementorIconBoxIcon}>
                    <span className={styles.elementorIcon}>
                      <FactoryIcon />
                    </span>
                  </div>
                  <div className={styles.elementorIconBoxContent}>
                    <h4 className={styles.elementorIconBoxTitle}>
                      <span>Heavy Industrial</span>
                    </h4>
                    <p className={styles.elementorIconBoxDescription}>
                      Konstruktion's industrial construction companies respond to the unique needs of clients in the petrochemical, oil and gas, pulp and paper, mining, and power and renewable industries.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Tags as individual heading widgets */}
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/factory/">Factory</a>
                </h6>
              </div>
            </div>
            
            <div className={`${styles.elementorElement} ${styles.elementorWidgetWidthAuto} ${styles.elementorWidget} ${styles.elementorWidgetHeading}`}>
              <div className={styles.elementorWidgetContainer}>
                <h6 className={`${styles.elementorHeadingTitle} ${styles.elementorSizeDefault}`}>
                  <a href="/tag/refinery/">Refinery</a>
                </h6>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurSectors;