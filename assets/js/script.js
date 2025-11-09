// Simple JS for small interactions
document.addEventListener('DOMContentLoaded', function(){
  // --- Site Name Management ---
  // Store the company name in a single place for easy management
  const SITE_NAME = "Nyame Nanim Enterprise";

  // Function to dynamically insert the site name
  function applySiteName() {
    // Update the browser tab title
    const currentTitle = document.title;
    if (currentTitle.includes('—')) {
        // Keep the page name (e.g., 'Home — ')
        document.title = currentTitle.replace(/Nyame Nanim Enterprise/g, SITE_NAME);
    } else if (currentTitle.includes('(Placeholder)')) {
        // Handle placeholder pages
        document.title = currentTitle.replace(/\(Placeholder\)/g, '').trim() + ' — ' + SITE_NAME;
    } else {
        // Simple fallback
        document.title = SITE_NAME;
    }

    // Update the main header text elements
    const siteNameHeaders = document.querySelectorAll('#site-name-header');
    siteNameHeaders.forEach(header => {
      header.textContent = SITE_NAME;
    });

    // Update the tagline text (only on index page)
    const taglineElement = document.getElementById('tagline-text');
    if (taglineElement) {
        // This text is specific to the homepage tagline
        taglineElement.textContent = "Trusted agent services — MTN, Telecel, AT, Fidelity & ECG";
    }

    // Update footer text and copyright
    const footerHeaders = document.querySelectorAll('#footer-name-header');
    footerHeaders.forEach(header => {
      header.textContent = SITE_NAME;
    });
    
    const copyrightName = document.getElementById('copyright-name');
    if (copyrightName) {
      copyrightName.textContent = SITE_NAME;
    }
  }
  
  applySiteName();

  // Smooth scrolling for internal links (if any)
  document.querySelectorAll('a[href^="#"]').forEach(function(anchor){
    anchor.addEventListener('click', function(e){
      e.preventDefault();
      document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });

  // Mobile Menu Toggle Logic
  const menuToggle = document.querySelector('.menu-toggle');
  const siteHeader = document.querySelector('.site-header');
  const menuIcon = document.getElementById('menu-icon');

  if (menuToggle && siteHeader && menuIcon) {
    menuToggle.addEventListener('click', function() {
      // Toggle the 'menu-open' class on the header, which controls CSS display
      siteHeader.classList.toggle('menu-open');
      
      // Toggle the hamburger/close icon SVG
      if (siteHeader.classList.contains('menu-open')) {
          // Change to 'X' icon (close icon)
          menuIcon.innerHTML = '<line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line>';
      } else {
          // Change back to hamburger icon
          menuIcon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
      }
    });

    // Close menu when a link is clicked
    document.querySelectorAll('.main-nav a').forEach(link => {
      link.addEventListener('click', () => {
        // Only close on mobile (check if menu-open class exists)
        if (siteHeader.classList.contains('menu-open')) {
            siteHeader.classList.remove('menu-open');
            // Reset icon
            menuIcon.innerHTML = '<line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line>';
        }
      });
    });
  }
});