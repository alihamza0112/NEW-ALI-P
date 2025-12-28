import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import styles from '@/styles/Header.module.css';
import ColorSidebar from '@/components/ColorSidebar';
import ContactSidebar from '@/components/ContactSidebar';

const Header = () => {
  const router = useRouter();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isContactSidebarOpen, setIsContactSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  // Sample search data - replace with your actual data
  const sampleData = [
    { id: 1, title: 'Modern Architecture Project', type: 'Project', url: '/projects/modern-architecture' },
    { id: 2, title: 'Commercial Building Design', type: 'Project', url: '/projects/commercial-building' },
    { id: 3, title: 'Residential Complex', type: 'Project', url: '/projects/residential-complex' },
    { id: 4, title: 'John Smith - Lead Architect', type: 'People', url: '/team/john-smith' },
    { id: 5, title: 'Sustainable Construction', type: 'Topic', url: '/topics/sustainable-construction' },
    { id: 6, title: 'Interior Design Services', type: 'Topic', url: '/services/interior-design' },
  ];

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
    if (!isSearchOpen) {
      setSearchQuery('');
      setSearchResults([]);
    }
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleContactSidebar = () => {
    setIsContactSidebarOpen(!isContactSidebarOpen);
  };

  const closeContactSidebar = () => {
    setIsContactSidebarOpen(false);
  };

  const handleSearchInput = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 0) {
      // Filter sample data based on search query
      const filtered = sampleData.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.type.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Implement your search logic here
      console.log('Searching for:', searchQuery);
      // You can redirect to search results page or handle search differently
      // router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleResultClick = (result) => {
    closeSearch();
    router.push(result.url);
  };

  // Close search when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isSearchOpen && !event.target.closest(`.${styles.searchOverlay}`)) {
        // closeSearch();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isSearchOpen]);

  // Handle escape key to close search
  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    return () => {
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, [isSearchOpen]);

  return (
    <>
      {/* COLOR SIDEBAR COMPONENT */}
      <ColorSidebar />
      
      <header className={styles.headerSection}>
        <div className={styles.container}>
          {/* Logo */}
          <div className={styles.logoColumn}>
            <a href="/" className={styles.logoLink}>
              <div className={styles.logoWrapper}>
                <h4 className="cursor-pointer">Virtualtry.shop</h4>
              </div>
            </a>
          </div>
          
          {/* Navigation Menu - Using CSS Modules Classes */}
          <nav aria-label="Menu" className={styles.elementorNavMenuMain}>
            <ul className={styles.elementorNavMenu}>
              <li className={styles.menuItem}>
                <a href="/" className={styles.elementorItem}>
                  <span className={styles.vamtamNavTextWrap}>
                    <span className={styles.vamtamNavText}>HOME</span>
                  </span>
                </a>
              </li>
              <li className={styles.menuItem}>
                <a href="/about" className={styles.elementorItem}>
                  <span className={styles.vamtamNavTextWrap}>
                    <span className={styles.vamtamNavText}>ABOUT US</span>
                  </span>
                </a>
              </li>
              <li className={styles.menuItem}>
                <a href="/services" className={styles.elementorItem}>
                  <span className={styles.vamtamNavTextWrap}>
                    <span className={styles.vamtamNavText}>SERVICES</span>
                  </span>
                </a>
              </li>
              <li className={styles.menuItem}>
                <a href="/work" className={styles.elementorItem}>
                  <span className={styles.vamtamNavTextWrap}>
                    <span className={styles.vamtamNavText}>WORK</span>
                  </span>
                </a>
              </li>
              <li className={styles.menuItem}>
                <a href="/news" className={styles.elementorItem}>
                  <span className={styles.vamtamNavTextWrap}>
                    <span className={styles.vamtamNavText}>NEWS</span>
                  </span>
                </a>
              </li>
            </ul>
          </nav>

          {/* Right Section - Exact Elementor Structure */}
          <div className={styles.elementorWidgetWrap}>
            {/* Search Icon */}
            <div className={styles.elementorWidget}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorIconWrapper}>
                  <a 
                    className={styles.elementorIcon} 
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      toggleSearch();
                    }}
                    aria-label="Open search"
                  >
                    {/* Search Icon SVG */}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Get in Touch Button */}
            <div className={styles.elementorWidgetButton}>
              <div className={styles.elementorWidgetContainer}>
                <div className={styles.elementorButtonWrapper}>
                  <button 
                    className={styles.elementorButton} 
                    onClick={toggleContactSidebar}
                    type="button"
                  >
                    <span className={styles.elementorButtonContentWrapper}>
                      <span className={styles.elementorButtonIcon}>
                        {/* Contact Icon SVG - 4 dots in 2x2 grid */}
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="6" cy="6" r="2"/>
                          <circle cx="18" cy="6" r="2"/>
                          <circle cx="6" cy="18" r="2"/>
                          <circle cx="18" cy="18" r="2"/>
                        </svg>
                      </span>
                      <span className={styles.elementorButtonText}>
                        <span className={styles.vamtamBtnText}>Get in touch</span>
                      </span>
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Drawer Icon - Only visible on small screens */}
          <button 
            className={styles.menuDrawerIcon}
            onClick={toggleMobileMenu}
            aria-label="Toggle mobile menu"
            style={{ display: 'none' }}
          >
            <span className={styles.drawerLine}></span>
            <span className={styles.drawerLine}></span>
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenuOverlay}>
          <div className={styles.mobileMenuContainer}>
            <button 
              className={styles.closeMobileMenu}
              onClick={closeMobileMenu}
              aria-label="Close mobile menu"
            >
              ×
            </button>
            <nav className={styles.mobileNav}>
              <ul className={styles.mobileNavList}>
                <li className={styles.mobileNavItem}>
                  <a href="/" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    HOME
                  </a>
                </li>
                <li className={styles.mobileNavItem}>
                  <a href="/about" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    ABOUT US
                  </a>
                </li>
                <li className={styles.mobileNavItem}>
                  <a href="/services" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    SERVICES
                  </a>
                </li>
                <li className={styles.mobileNavItem}>
                  <a href="/work" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    WORK
                  </a>
                </li>
                <li className={styles.mobileNavItem}>
                  <a href="/news" className={styles.mobileNavLink} onClick={closeMobileMenu}>
                    NEWS
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      )}

      {/* Search Overlay - Enhanced with Results */}
      {isSearchOpen && (
        <div className={styles.searchOverlay}>
          <div className={styles.searchContainer}>
            <form className={styles.searchForm} onSubmit={handleSearchSubmit}>
              <div className={styles.searchInputContainer}>
                <input
                  type="search"
                  placeholder="Search for projects, people, or topics..."
                  className={styles.searchInput}
                  value={searchQuery}
                  onChange={handleSearchInput}
                  autoFocus
                />
                <button type="submit" className={styles.searchSubmit}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                  </svg>
                </button>
              </div>
            </form>

            {/* Search Results */}
            {searchQuery && searchResults.length > 0 && (
              <div className={styles.searchResults}>
                <div className={styles.searchResultsTitle}>
                  Search Results ({searchResults.length})
                </div>
                {searchResults.map((result) => (
                  <div 
                    key={result.id} 
                    className={styles.searchResultItem}
                    onClick={() => handleResultClick(result)}
                  >
                    <div style={{ fontWeight: '500', color: '#333', marginBottom: '4px' }}>
                      {result.title}
                    </div>
                    <div style={{ fontSize: '12px', color: '#666', textTransform: 'uppercase', letterSpacing: '1px' }}>
                      {result.type}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* No Results Message */}
            {searchQuery && searchResults.length === 0 && searchQuery.length > 2 && (
              <div className={styles.searchResults}>
                <div className={styles.searchResultsTitle}>
                  No Results Found
                </div>
                <div className={styles.searchResultItem}>
                  <div style={{ color: '#666', fontStyle: 'italic' }}>
                    No results found for "{searchQuery}". Try different keywords.
                  </div>
                </div>
              </div>
            )}

            <button 
              className={styles.closeButton}
              onClick={closeSearch}
              aria-label="Close search"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Contact Sidebar */}
      <ContactSidebar 
        isOpen={isContactSidebarOpen} 
        onClose={closeContactSidebar} 
      />
    </>
  );
};

export default Header;