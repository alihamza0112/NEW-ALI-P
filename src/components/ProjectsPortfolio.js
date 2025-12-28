import React, { useState } from 'react';
import styles from '@/styles/ProjectsPortfolio.module.css';

const ProjectsPortfolio = () => {
  const [activeTab, setActiveTab] = useState(1);

  const projectData = {
    1: [ // All
      {
        id: 1,
        title: "One Thousand Museum",
        category: "Residential",
        image: "/pexels-chait-goli-2088233.webp",
        tags: ["Residential"]
      },
      {
        id: 2,
        title: "Station Home",
        category: "Public Buildings",
        image: "/pexels-kampus-production-8353832.webp",
        tags: ["Public Buildings"]
      },
      {
        id: 3,
        title: "Railcar Factory",
        category: "Hospitality",
        image: "/pexels-kindel-media-9800090.webp",
        tags: ["Hospitality"]
      },
      {
        id: 4,
        title: "Park Offices",
        category: "Hospitality",
        image: "/pexels-photoscom-93400-2.webp",
        tags: ["Hospitality"]
      },
      {
        id: 5,
        title: "Kitchen Renovation",
        category: "Renovation",
        image: "/pexels-pixabay-290275.webp",
        tags: ["Renovation"]
      },
      {
        id: 6,
        title: "Astor Place Boutique Condo",
        category: "Heavy Industrial",
        image: "/pexels-lilli-waugh-2407196.webp",
        tags: ["Heavy Industrial", "Renovation"]
      },
      {
        id: 7,
        title: "Floor and Railing Repairs",
        category: "Renovation",
        image: "/pexels-linkedin-sales-navigator-2182970-1.webp",
        tags: ["Renovation"]
      },
      {
        id: 8,
        title: "Small Bathroom Tiling",
        category: "Renovation",
        image: "/pexels-matheus-viana-2414036.webp",
        tags: ["Renovation"]
      },
      {
        id: 9,
        title: "Roof Restoration Coventry",
        category: "Heavy Industrial",
        image: "/pexels-mantas-sinkevicius-1106476-1.webp",
        tags: ["Heavy Industrial", "Renovation"]
      }
    ],
    2: [ // Buildings
      {
        id: 10,
        title: "Maly Building",
        category: "Buildings",
        image: "/pexels-diana-4445009.jpg",
        tags: ["Buildings", "Public Buildings", "Residential"]
      },
      {
        id: 11,
        title: "Park Offices",
        category: "Buildings",
        image: "/pexels-photoscom-93400-2.webp",
        tags: ["Buildings", "Residential"]
      },
      {
        id: 12,
        title: "One South First with long title here and here",
        category: "Buildings",
        image: "/pexels-kindel-media-9800090-2.webp",
        tags: ["Buildings", "Hospitality", "Residential"]
      },
      {
        id: 13,
        title: "Betances Residence",
        category: "Buildings",
        image: "/pexels-pixabay-290275.webp",
        tags: ["Buildings", "Residential"]
      },
      {
        id: 14,
        title: "Betances Residence",
        category: "Buildings",
        image: "/pexels-lilli-waugh-2407196.webp",
        tags: ["Buildings", "Residential"]
      }
    ],
    3: [ // Residential
      {
        id: 1,
        title: "One Thousand Museum",
        category: "Residential",
        image: "/pexels-chait-goli-2088233.webp",
        tags: ["Residential"]
      },
      {
        id: 10,
        title: "Maly Building",
        category: "Buildings",
        image: "/pexels-diana-4445009.jpg",
        tags: ["Buildings", "Public Buildings", "Residential"]
      },
      {
        id: 11,
        title: "Park Offices",
        category: "Buildings",
        image: "/pexels-photoscom-93400-2.webp",
        tags: ["Buildings", "Residential"]
      },
      {
        id: 12,
        title: "One South First with long title here and here",
        category: "Buildings",
        image: "/pexels-kindel-media-9800090-2.webp",
        tags: ["Buildings", "Hospitality", "Residential"]
      },
      {
        id: 13,
        title: "Betances Residence",
        category: "Buildings",
        image: "/pexels-pixabay-290275.webp",
        tags: ["Buildings", "Residential"]
      },
      {
        id: 14,
        title: "Betances Residence",
        category: "Buildings",
        image: "/pexels-lilli-waugh-2407196.webp",
        tags: ["Buildings", "Residential"]
      },
      {
        id: 15,
        title: "Minimal home",
        category: "Residential",
        image: "/pexels-bilal-mansuri-13041121.jpg",
        tags: ["Residential"]
      },
      {
        id: 16,
        title: "Residential in SoHo",
        category: "Residential",
        image: "/pexels-lina-kivaka-1841147-1.jpg",
        tags: ["Residential"]
      }
    ],
    4: [ // Hospitality
      {
        id: 3,
        title: "Railcar Factory",
        category: "Hospitality",
        image: "/pexels-kindel-media-9800090.webp",
        tags: ["Hospitality"]
      },
      {
        id: 4,
        title: "Park Offices",
        category: "Hospitality",
        image: "/pexels-photoscom-93400-2.webp",
        tags: ["Hospitality"]
      },
      {
        id: 12,
        title: "One South First with long title here and here",
        category: "Buildings",
        image: "/pexels-kindel-media-9800090-2.webp",
        tags: ["Buildings", "Hospitality", "Residential"]
      }
    ],
    5: [ // Public Buildings
      {
        id: 2,
        title: "Station Home",
        category: "Public Buildings",
        image: "/pexels-kampus-production-8353832.webp",
        tags: ["Public Buildings"]
      },
      {
        id: 10,
        title: "Maly Building",
        category: "Buildings",
        image: "/pexels-diana-4445009.jpg",
        tags: ["Buildings", "Public Buildings", "Residential"]
      }
    ],
    6: [ // Heavy Industrial
      {
        id: 6,
        title: "Astor Place Boutique Condo",
        category: "Heavy Industrial",
        image: "/pexels-lilli-waugh-2407196.webp",
        tags: ["Heavy Industrial", "Renovation"]
      },
      {
        id: 9,
        title: "Roof Restoration Coventry",
        category: "Heavy Industrial",
        image: "/pexels-mantas-sinkevicius-1106476-1.webp",
        tags: ["Heavy Industrial", "Renovation"]
      }
    ],
    7: [ // Renovation
      {
        id: 5,
        title: "Kitchen Renovation",
        category: "Renovation",
        image: "/pexels-pixabay-290275.webp",
        tags: ["Renovation"]
      },
      {
        id: 6,
        title: "Astor Place Boutique Condo",
        category: "Heavy Industrial",
        image: "/pexels-lilli-waugh-2407196.webp",
        tags: ["Heavy Industrial", "Renovation"]
      },
      {
        id: 7,
        title: "Floor and Railing Repairs",
        category: "Renovation",
        image: "/pexels-linkedin-sales-navigator-2182970-1.webp",
        tags: ["Renovation"]
      },
      {
        id: 8,
        title: "Small Bathroom Tiling",
        category: "Renovation",
        image: "/pexels-matheus-viana-2414036.webp",
        tags: ["Renovation"]
      },
      {
        id: 9,
        title: "Roof Restoration Coventry",
        category: "Heavy Industrial",
        image: "/pexels-mantas-sinkevicius-1106476-1.webp",
        tags: ["Heavy Industrial", "Renovation"]
      },
      {
        id: 17,
        title: "John Mayer Kitchen Renovation",
        category: "Renovation",
        image: "/pexels-john-mayer-kitchen.jpg",
        tags: ["Renovation"]
      }
    ]
  };

  const tabs = [
    { id: 1, label: "All" },
    { id: 2, label: "Buildings" },
    { id: 3, label: "Residential" },
    { id: 4, label: "Hospitality" },
    { id: 5, label: "Public Buildings" },
    { id: 6, label: "Heavy Industrial" },
    { id: 7, label: "Renovation" }
  ];

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  return (
    <section className={styles.elementorSection}>
      <div className={styles.elementorContainer}>
        <div className={styles.elementorColumn}>
          <div className={styles.elementorWidgetWrap}>

            {/* Tab Content */}
            {tabs.map((tab) => (
              <div
                key={tab.id}
                id={`elementor-tab-content-${tab.id}`}
                className={`${styles.elementorTabContent} ${activeTab === tab.id ? styles.elementorActive : ''}`}
                data-tab={tab.id}
                role="tabpanel"
                aria-labelledby={`elementor-tab-title-${tab.id}`}
                tabIndex={activeTab === tab.id ? 0 : -1}
                hidden={activeTab !== tab.id}
                style={{ display: activeTab === tab.id ? 'block' : 'none' }}
              >
                <div className={styles.elementorSection}>
                  <div className={styles.elementorContainer}>
                    <div className={styles.elementorColumn}>
                      <div className={styles.elementorWidgetWrap}>
                        <div className={styles.elementorElement}>
                          <div className={styles.elementorWidgetContainer}>
                            <div className={styles.elementorPostsContainer}>
                              {projectData[tab.id]?.map((project) => (
                                <article key={project.id} className={styles.elementorPost} role="listitem">
                                  <div className={styles.vamtamPostThumbWrap}>
                                    <a className={styles.elementorPostThumbnailLink} href="#" tabIndex={-1}>
                                      <div className={styles.elementorPostThumbnail}>
                                        <img
                                          decoding="async"
                                          width="790"
                                          height="980"
                                          src={project.image}
                                          alt={project.title}
                                        />
                                      </div>
                                    </a>
                                    <div className={styles.vamtamReadMoreWrap}>
                                      <a className={styles.vamtamReadMoreIcon} href="#">
                                        <i className="vamtamtheme- vamtam-theme-plus"></i>
                                      </a>
                                      <a className={styles.elementorPostReadMore} href="#" aria-label={`Read more about ${project.title}`} tabIndex={-1}>
                                        View project
                                      </a>
                                    </div>
                                  </div>
                                  <div className={styles.elementorPostMetaData}>
                                    <div className={styles.vamtamPostTags}>
                                      {project.tags.map((tag, index) => (
                                        <React.Fragment key={tag}>
                                          <a href="#" rel="tag">{tag}</a>
                                          {index < project.tags.length - 1 && ', '}
                                        </React.Fragment>
                                      ))}
                                    </div>
                                  </div>
                                  <div className={styles.elementorPostText}>
                                    <h3 className={styles.elementorPostTitle}>
                                      <a href="#">{project.title}</a>
                                    </h3>
                                  </div>
                                </article>
                              ))}
                            </div>
                            
                            {/* Load More Button */}
                            <div className={styles.elementorButtonWrapper}>
                              <a href="#" className={styles.elementorButton} role="button">
                                <span className={styles.elementorButtonContentWrapper}>
                                  <span className={styles.elementorButtonText}>Load More</span>
                                </span>
                                <span className={styles.eLoadMoreSpinner}>
                                  <i aria-hidden="true" className="fas fa-spinner"></i>
                                </span>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPortfolio;
