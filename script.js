// Navigation functionality
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Mobile menu toggle
hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar scroll effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Gallery Modal functionality
const galleryItems = document.querySelectorAll('.gallery-item');
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        modal.style.display = 'block';
        modalImage.src = img.src;
        modalImage.alt = img.alt;
        modalCaption.textContent = img.alt;
        document.body.style.overflow = 'hidden';
    });
});

// Close modal
modalClose.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside the image
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ============================================
// EMAIL CONFIGURATION - SETUP REQUIRED
// ============================================
// To enable automatic email sending, you need to:
// 1. Sign up at https://www.emailjs.com/ (free account)
// 2. Create an Email Service (Gmail recommended)
// 3. Create an Email Template
// 4. Get your Public Key, Service ID, and Template ID
// 5. Update the values below:

const EMAILJS_CONFIG = {
    PUBLIC_KEY: "YOUR_PUBLIC_KEY",      // Replace with your EmailJS Public Key
    SERVICE_ID: "YOUR_SERVICE_ID",      // Replace with your EmailJS Service ID
    TEMPLATE_ID: "YOUR_TEMPLATE_ID",    // Replace with your EmailJS Template ID
    STUDIO_EMAIL: "group.of.drns@gmail.com"  // Studio email (already set)
};

// Initialize EmailJS
(function() {
    if (EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_PUBLIC_KEY") {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
    }
})();

// Check if EmailJS is properly configured
const emailjsConfigured = typeof emailjs !== 'undefined' && 
                          EMAILJS_CONFIG.PUBLIC_KEY !== "YOUR_PUBLIC_KEY" &&
                          EMAILJS_CONFIG.SERVICE_ID !== "YOUR_SERVICE_ID" &&
                          EMAILJS_CONFIG.TEMPLATE_ID !== "YOUR_TEMPLATE_ID";

// Contact form handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        message: document.getElementById('message').value.trim()
    };

    // Validate form
    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.message) {
        showFormMessage('Please fill in all required fields.', 'error');
        return;
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        showFormMessage('Please enter a valid email address.', 'error');
        return;
    }

    // Validate phone format (basic validation)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(formData.phone)) {
        showFormMessage('Please enter a valid phone number.', 'error');
        return;
    }

    // Prepare email template parameters
    const serviceOptions = {
        'portrait': 'Portrait Photography',
        'wedding': 'Wedding Photography',
        'event': 'Event Photography',
        'family': 'Family Photography',
        'product': 'Product Photography',
        'fashion': 'Fashion Photography'
    };

    // Prepare email template parameters for EmailJS
    const templateParams = {
        to_email: EMAILJS_CONFIG.STUDIO_EMAIL,
        to_name: 'DRNS Group of Studio',
        from_name: formData.name,
        from_email: formData.email,
        customer_email: formData.email,
        phone: formData.phone,
        service: serviceOptions[formData.service] || formData.service,
        date: formData.date || 'Not specified',
        message: formData.message,
        reply_to: formData.email,
        subject: `New Booking Request - ${serviceOptions[formData.service] || formData.service}`
    };

    // Prepare mailto link as fallback
    const subject = encodeURIComponent(`Booking Request - ${serviceOptions[formData.service] || formData.service}`);
    const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n` +
        `Service: ${serviceOptions[formData.service] || formData.service}\n` +
        `Preferred Date: ${formData.date || 'Not specified'}\n\n` +
        `Message:\n${formData.message}`
    );

    // Send email using EmailJS if configured, otherwise use mailto
    if (emailjsConfigured) {
        // Show loading message
        showFormMessage('Sending your booking request...', 'success');

        // Send email directly to studio using EmailJS
        emailjs.send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, templateParams)
            .then(function(response) {
                console.log('Email sent successfully!', response.status, response.text);
                showFormMessage('Thank you! Your booking request has been sent successfully. We will get back to you soon at ' + formData.email, 'success');
                // Reset form after successful submission
                setTimeout(() => {
                    contactForm.reset();
                    formMessage.style.display = 'none';
                }, 8000);
            }, function(error) {
                // Fallback to mailto if EmailJS fails
                console.error('EmailJS error:', error);
                showFormMessage('Email service error. Opening your email client as fallback...', 'error');
                setTimeout(() => {
                    sendViaMailto(subject, body);
                }, 2000);
            });
    } else {
        // EmailJS not configured - use mailto link
        showFormMessage('Email service not configured. Opening your email client...', 'error');
        sendViaMailto(subject, body);
    }
});

function sendViaMailto(subject, body) {
    window.location.href = `mailto:${EMAILJS_CONFIG.STUDIO_EMAIL}?subject=${subject}&body=${body}`;
    showFormMessage('Please review and send the email from your email client.', 'success');
    setTimeout(() => {
        contactForm.reset();
        formMessage.style.display = 'none';
    }, 5000);
}

function showFormMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = `form-message ${type}`;
    formMessage.style.display = 'block';
    
    // Scroll to message
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Set minimum date for date picker to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Album upload functionality
let albums = JSON.parse(localStorage.getItem('albums')) || [];
let selectedFiles = [];

const albumForm = document.getElementById('albumForm');
const albumPhotosInput = document.getElementById('albumPhotos');
const fileUploadArea = document.getElementById('fileUploadArea');
const filePreview = document.getElementById('filePreview');
const albumsGrid = document.getElementById('albumsGrid');
const albumFormMessage = document.getElementById('albumFormMessage');

// File input change handler
albumPhotosInput.addEventListener('change', (e) => {
    handleFiles(e.target.files);
});

// Drag and drop functionality
fileUploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileUploadArea.style.borderColor = '#3498db';
    fileUploadArea.style.background = '#f0f8ff';
});

fileUploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    fileUploadArea.style.borderColor = '#ccc';
    fileUploadArea.style.background = '#ffffff';
});

fileUploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    fileUploadArea.style.borderColor = '#ccc';
    fileUploadArea.style.background = '#ffffff';
    const files = e.dataTransfer.files;
    handleFiles(files);
    albumPhotosInput.files = files;
});

function handleFiles(files) {
    selectedFiles = Array.from(files);
    filePreview.innerHTML = '';
    
    selectedFiles.forEach((file, index) => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const previewItem = document.createElement('div');
                previewItem.className = 'file-preview-item';
                previewItem.innerHTML = `
                    <img src="${e.target.result}" alt="${file.name}">
                    <button type="button" class="remove-file" data-index="${index}">&times;</button>
                `;
                filePreview.appendChild(previewItem);
                
                // Remove file handler
                previewItem.querySelector('.remove-file').addEventListener('click', () => {
                    selectedFiles.splice(index, 1);
                    updateFileInput();
                    previewItem.remove();
                });
            };
            reader.readAsDataURL(file);
        }
    });
}

function updateFileInput() {
    const dt = new DataTransfer();
    selectedFiles.forEach(file => dt.items.add(file));
    albumPhotosInput.files = dt.files;
}

// Album form submission
albumForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const albumName = document.getElementById('albumName').value.trim();
    const albumDescription = document.getElementById('albumDescription').value.trim();
    
    if (!albumName) {
        showAlbumMessage('Please enter an album name.', 'error');
        return;
    }
    
    if (selectedFiles.length === 0) {
        showAlbumMessage('Please select at least one photo.', 'error');
        return;
    }
    
    // Create album object
    const album = {
        id: Date.now(),
        name: albumName,
        description: albumDescription,
        photos: [],
        createdAt: new Date().toISOString()
    };
    
    // Convert files to base64 (for localStorage storage)
    let processedPhotos = 0;
    selectedFiles.forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            album.photos.push({
                name: file.name,
                data: e.target.result
            });
            processedPhotos++;
            
            if (processedPhotos === selectedFiles.length) {
                albums.push(album);
                localStorage.setItem('albums', JSON.stringify(albums));
                displayAlbums();
                albumForm.reset();
                selectedFiles = [];
                filePreview.innerHTML = '';
                showAlbumMessage('Album created successfully!', 'success');
            }
        };
        reader.readAsDataURL(file);
    });
});

function showAlbumMessage(message, type) {
    albumFormMessage.textContent = message;
    albumFormMessage.className = `form-message ${type}`;
    albumFormMessage.style.display = 'block';
    
    setTimeout(() => {
        albumFormMessage.style.display = 'none';
    }, 5000);
}

// Display albums
function displayAlbums() {
    if (albums.length === 0) {
        albumsGrid.innerHTML = '<p class="no-albums">No albums yet. Create your first album above!</p>';
        return;
    }
    
    albumsGrid.innerHTML = '';
    albums.forEach(album => {
        const albumCard = document.createElement('div');
        albumCard.className = 'album-card';
        const firstPhoto = album.photos.length > 0 ? album.photos[0].data : '';
        const date = new Date(album.createdAt).toLocaleDateString();
        
        albumCard.innerHTML = `
            <img src="${firstPhoto}" alt="${album.name}" class="album-card-image" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'400\' height=\'200\'%3E%3Crect fill=\'%23f0f0f0\' width=\'400\' height=\'200\'/%3E%3Ctext fill=\'%23999\' font-family=\'sans-serif\' font-size=\'18\' x=\'50%25\' y=\'50%25\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3ENo Image%3C/text%3E%3C/svg%3E'">
            <div class="album-card-content">
                <h4 class="album-card-title">${album.name}</h4>
                ${album.description ? `<p class="album-card-description">${album.description}</p>` : ''}
                <div class="album-card-meta">
                    <span>${album.photos.length} photo${album.photos.length !== 1 ? 's' : ''}</span>
                    <span>${date}</span>
                </div>
                <div class="album-card-actions">
                    <button class="btn-view" onclick="viewAlbum(${album.id})">View</button>
                    <button class="btn-delete" onclick="deleteAlbum(${album.id})">Delete</button>
                </div>
            </div>
        `;
        albumsGrid.appendChild(albumCard);
    });
}

// View album
window.viewAlbum = function(albumId) {
    const album = albums.find(a => a.id === albumId);
    if (!album) return;
    
    // Create modal for viewing album
    const albumModal = document.createElement('div');
    albumModal.className = 'modal';
    albumModal.id = 'albumModal';
    albumModal.innerHTML = `
        <span class="modal-close" onclick="closeAlbumModal()">&times;</span>
        <div class="album-modal-content">
            <h2>${album.name}</h2>
            ${album.description ? `<p>${album.description}</p>` : ''}
            <div class="album-photos-grid">
                ${album.photos.map(photo => `
                    <img src="${photo.data}" alt="${photo.name}" class="album-photo" onclick="viewPhoto('${photo.data}')">
                `).join('')}
            </div>
        </div>
    `;
    document.body.appendChild(albumModal);
    albumModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
};

window.closeAlbumModal = function() {
    const modal = document.getElementById('albumModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        modal.remove();
    }
};

window.viewPhoto = function(photoSrc) {
    modal.style.display = 'block';
    modalImage.src = photoSrc;
    modalCaption.textContent = '';
    document.body.style.overflow = 'hidden';
};

// Delete album
window.deleteAlbum = function(albumId) {
    if (confirm('Are you sure you want to delete this album?')) {
        albums = albums.filter(a => a.id !== albumId);
        localStorage.setItem('albums', JSON.stringify(albums));
        displayAlbums();
    }
};

// Initialize albums display on page load
displayAlbums();

// Observe service cards and gallery items
document.querySelectorAll('.service-card, .gallery-item, .about-text, .contact-form, .upload-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add active class to current section in navigation
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
});

