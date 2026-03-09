// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pageSections = document.querySelectorAll('.page-section');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    // Navigation click handlers
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            showSection(targetId);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu
            navMenu.classList.remove('active');
            
            // Re-apply current language to the new section
            const currentLang = document.documentElement.lang === 'en' ? 'en' : 'ar';
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                updateSectionContent(targetSection, currentLang);
            }
        });
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Show specific section
    function showSection(sectionId) {
        pageSections.forEach(section => {
            section.classList.remove('active');
        });
        
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            setTimeout(() => {
                targetSection.classList.add('active');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }, 100);
        }
    }

    // Go home function
    window.goHome = function() {
        showSection('home');
        navLinks.forEach(l => l.classList.remove('active'));
        document.querySelector('a[href="#home"]').classList.add('active');
        
        // Re-apply current language to home section
        const currentLang = document.documentElement.lang === 'en' ? 'en' : 'ar';
        const homeSection = document.getElementById('home');
        if (homeSection) {
            updateSectionContent(homeSection, currentLang);
        }
    };

    // Sound functionality
    window.playSound = function(type) {
        // Create audio context for sound generation
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        if (type === 'ambient') {
            // Create ambient hotel sounds (gentle background noise)
            createAmbientSound(audioContext);
        } else if (type === 'nature') {
            // Create nature sounds (birds, water)
            createNatureSound(audioContext);
        }
    }

    function createAmbientSound(audioContext) {
        const duration = 3; // 3 seconds of ambient sound
        const sampleRate = audioContext.sampleRate;
        const buffer = audioContext.createBuffer(2, duration * sampleRate, sampleRate);
        
        for (let channel = 0; channel < 2; channel++) {
            const channelData = buffer.getChannelData(channel);
            for (let i = 0; i < channelData.length; i++) {
                // Generate gentle white noise with filtering
                channelData[i] = (Math.random() - 0.5) * 0.05;
                // Add some low frequency rumble
                channelData[i] += Math.sin(2 * Math.PI * 50 * i / sampleRate) * 0.02;
                // Add some mid frequency content
                channelData[i] += Math.sin(2 * Math.PI * 200 * i / sampleRate) * 0.01;
            }
        }
        
        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        
        // Add some filtering to make it more pleasant
        const filter = audioContext.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 1000;
        
        // Add gain control
        const gainNode = audioContext.createGain();
        gainNode.gain.value = 0.3;
        
        // Connect nodes
        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Play the sound
        source.start(0);
        
        // Show visual feedback
        showSoundFeedback('أصوات الفندق المريحة');
    }

    function createNatureSound(audioContext) {
        const duration = 3; // 3 seconds of nature sounds
        const sampleRate = audioContext.sampleRate;
        const buffer = audioContext.createBuffer(2, duration * sampleRate, sampleRate);
        
        for (let channel = 0; channel < 2; channel++) {
            const channelData = buffer.getChannelData(channel);
            for (let i = 0; i < channelData.length; i++) {
                // Generate bird-like chirps (high frequency bursts)
                const chirp = Math.sin(2 * Math.PI * 2000 * i / sampleRate) * 
                             Math.exp(-Math.pow((i % 10000) - 5000, 2) / 1000000) * 0.1;
                
                // Generate water-like sounds (filtered noise)
                const water = (Math.random() - 0.5) * 0.03;
                
                // Generate wind sounds (very low frequency)
                const wind = Math.sin(2 * Math.PI * 30 * i / sampleRate) * 0.02;
                
                channelData[i] = chirp + water + wind;
            }
        }
        
        const source = audioContext.createBufferSource();
        source.buffer = buffer;
        
        // Add filtering for nature sounds
        const filter = audioContext.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 800;
        filter.Q.value = 2;
        
        // Add gain control
        const gainNode = audioContext.createGain();
        gainNode.gain.value = 0.4;
        
        // Connect nodes
        source.connect(filter);
        filter.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        // Play the sound
        source.start(0);
        
        // Show visual feedback
        showSoundFeedback('أصوات الطبيعة الهادئة');
    }

    function showSoundFeedback(soundType) {
        // Create temporary feedback element
        const feedback = document.createElement('div');
        feedback.textContent = `جاري تشغيل: ${soundType}`;
        feedback.style.cssText = `
            position: fixed;
            top: 100px;
            right: 50%;
            transform: translateX(50%);
            background: linear-gradient(135deg, #d8cfe0ff, #320161ff);
            color: white;
            padding: 1rem 2rem;
            border-radius: 25px;
            font-weight: 500;
            z-index: 10000;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(feedback);
        
        // Remove feedback after 2 seconds
        setTimeout(() => {
            feedback.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(feedback);
            }, 300);
        }, 2000);
    }

    // Add CSS animations for feedback
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                opacity: 0;
                transform: translateX(50%) translateY(-20px);
            }
            to {
                opacity: 1;
                transform: translateX(50%) translateY(0);
            }
        }
        
        @keyframes slideOut {
            from {
                opacity: 1;
                transform: translateX(50%) translateY(0);
            }
            to {
                opacity: 0;
                transform: translateX(50%) translateY(-20px);
            }
        }
    `;
    document.head.appendChild(style);

    // Smooth scroll behavior for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add parallax effect to hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroContent = document.querySelector('.hero-content');
        const heroImage = document.querySelector('.hero-image');
        
        if (heroContent && heroImage) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroImage.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Add hover effects to cards
    const cards = document.querySelectorAll('.facility-item, .package-card, .transport-feature');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Initialize page with home section
    showSection('home');
});

// Font size control
window.changeFontSize = function(size) {
    const root = document.documentElement;
    const newSize = size === 100 ? '16px' : '19px';
    root.style.fontSize = newSize;
    
    // Update active button
    document.querySelectorAll('.font-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Show feedback
    showFeedback(`تم تغيير حجم الخط إلى ${size}%`);
};

// Additional utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Contact form submission
window.sendMessage = function(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Create WhatsApp message
    const whatsappMessage = `🐾 رسالة جديدة من فندق لوفينغ هومز\n\n👤 الاسم: ${name}\n📞 الهاتف: ${phone}\n💬 الرسالة: ${message}`;
    const whatsappUrl = `https://wa.me/9627XXXXXXXX?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Open WhatsApp
    window.open(whatsappUrl, '_blank');
    
    // Show feedback
    showFeedback('جاري فتح واتساب لإرسال رسالتك...');
    
    // Reset form
    event.target.reset();
};

// Add resize handler for responsive design
window.addEventListener('resize', debounce(() => {
    // Handle any resize-specific logic here
    if (window.innerWidth > 768) {
        document.querySelector('.nav-menu').classList.remove('active');
    }
}, 250));
