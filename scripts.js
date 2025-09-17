document.addEventListener('DOMContentLoaded', () => {
      const uploadBox = document.getElementById('uploadBox');
      const fileInput = document.getElementById('fileInput');
      const urlInput = document.getElementById('urlInput');
      const urlSubmit = document.getElementById('urlSubmit');
      const imagePreview = document.getElementById('imagePreview');
      const previewImg = document.getElementById('previewImg');
      const removeBtn = document.getElementById('removeBtn');
      const replaceBtn = document.getElementById('replaceBtn');
      const menuToggle = document.querySelector('.menu-toggle');
      const navLinks = document.querySelector('.nav-links');
      const footerLinks = document.querySelectorAll('.footer-links a');

      // Handle menu toggle for mobile
      menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.top-nav') && navLinks.classList.contains('active')) {
          navLinks.classList.remove('active');
        }
      });

      // Handle footer links
      footerLinks.forEach(link => {
        link.addEventListener('click', (e) => {
          // Check if link points to current page or different page
          const href = link.getAttribute('href');
          const feature = link.getAttribute('data-feature');
          
          if (href.includes(window.location.pathname)) {
            // Same page, just set the feature
            e.preventDefault();
            // For index page, we might want to scroll to a specific section
            if (feature && document.getElementById(feature)) {
              document.getElementById(feature).scrollIntoView({ behavior: 'smooth' });
            }
          } else {
            // Different page, store the feature in sessionStorage
            sessionStorage.setItem('redirectFeature', feature);
          }
        });
      });

      // Handle file input
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && file.size <= 10 * 1024 * 1024 && ['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)) {
          const reader = new FileReader();
          reader.onload = (e) => {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadBox.style.display = 'none';
          };
          reader.readAsDataURL(file);
        } else {
          alert('File must be under 10MB and in JPG, PNG, GIF, or WEBP format.');
        }
      });

      // Handle URL submit
      urlSubmit.addEventListener('click', () => {
        const url = urlInput.value.trim();
        if (url) {
          previewImg.src = url;
          imagePreview.style.display = 'block';
          uploadBox.style.display = 'none';
        } else {
          alert('Please enter a valid URL.');
        }
      });

      // Handle remove button
      removeBtn.addEventListener('click', () => {
        imagePreview.style.display = 'none';
        uploadBox.style.display = 'block';
        previewImg.src = '';
        fileInput.value = '';
        urlInput.value = '';
      });

      // Handle replace button
      replaceBtn.addEventListener('click', () => {
        imagePreview.style.display = 'none';
        uploadBox.style.display = 'block';
        fileInput.value = '';
        urlInput.value = '';
      });

      // Drag and drop
      uploadBox.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadBox.style.backgroundColor = '#eff6ff';
        uploadBox.style.borderColor = '#2563eb';
      });

      uploadBox.addEventListener('dragleave', (e) => {
        e.preventDefault();
        uploadBox.style.backgroundColor = '#f9fafb';
        uploadBox.style.borderColor = '#d1d5db';
      });

      uploadBox.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadBox.style.backgroundColor = '#f9fafb';
        uploadBox.style.borderColor = '#d1d5db';
        const file = e.dataTransfer.files[0];
        if (file && file.size <= 10 * 1024 * 1024 && ['image/jpeg', 'image/png', 'image/gif', 'image/webp'].includes(file.type)) {
          const reader = new FileReader();
          reader.onload = (e) => {
            previewImg.src = e.target.result;
            imagePreview.style.display = 'block';
            uploadBox.style.display = 'none';
          };
          reader.readAsDataURL(file);
        } else {
          alert('File must be under 10MB and in JPG, PNG, GIF, or WEBP format.');
        }
      });

      // Handle search functionality
      const searchInput = document.getElementById('featureSearch');
      const searchBtn = document.getElementById('searchBtn');

      searchBtn.addEventListener('click', handleSearch);
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          handleSearch();
        }
      });

      function handleSearch() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        if (!searchTerm) return;

        // Map search terms to pages
        const searchMap = {
          'resize': 'resize.html',
          'crop': 'crop.html',
          'compress': 'compress.html',
          'convert': 'convert.html',
          'meme': 'meme.html',
          'pricing': 'pricing.html'
        };

        // Find the best match
        let targetPage = null;
        for (const [key, value] of Object.entries(searchMap)) {
          if (searchTerm.includes(key)) {
            targetPage = value;
            break;
          }
        }

        if (targetPage) {
          window.location.href = targetPage;
        } else {
          // Show suggestions
          alert(`No exact match found for "${searchTerm}". Try one of these: resize, crop, compress, convert, meme, pricing`);
        }
      }
    });