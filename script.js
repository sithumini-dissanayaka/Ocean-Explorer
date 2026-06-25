
// ===========================
// DOM Elements
// ===========================
const sections = document.querySelectorAll("section, footer, #contact");
const navLinks = document.querySelectorAll(".nav-links a");
const navbar = document.getElementById("navbar");
const topBtn = document.getElementById("topBtn");
const loader = document.getElementById("loader");
const searchIcon = document.getElementById("searchIcon");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const modal = document.getElementById("infoModal");
const lightbox = document.getElementById("lightbox");
const newsletterForm = document.getElementById("newsletterForm");

// ===========================
// Loader
// ===========================
window.addEventListener("load", function () {
    if (loader) {
        setTimeout(() => {
            loader.classList.add("hidden");
            setTimeout(() => {
                loader.style.display = "none";
            }, 500);
        }, 800);
    }
});


// ===========================
// Active Navigation Link on Scroll
// ===========================
window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 180;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            let id = section.getAttribute("id");
            
            // If scrolling to contact section, use "footer" for nav link
            if (id === "contact") {
                current = "footer";
            } else {
                current = id;
            }
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

    // Navbar scroll effect
    if (navbar) {
        if (window.scrollY > 80) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    }

    // Back to top button
    if (topBtn) {
        if (window.scrollY > 400) {
            topBtn.style.display = "block";
            topBtn.style.opacity = "1";
        } else {
            topBtn.style.opacity = "0";
            setTimeout(() => {
                if (window.scrollY <= 400) {
                    topBtn.style.display = "none";
                }
            }, 300);
        }
    }
});
// ===========================
// Scroll Reveal Animation
// ===========================
const reveals = document.querySelectorAll(".reveal");

const revealSections = () => {
    reveals.forEach(section => {
        const windowHeight = window.innerHeight;
        const revealTop = section.getBoundingClientRect().top;
        const revealPoint = 120;

        if (revealTop < windowHeight - revealPoint) {
            section.classList.add("active");
        }
    });
};

window.addEventListener("scroll", revealSections);
revealSections();

// ===========================
// Back To Top Button
// ===========================
if (topBtn) {
    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ===========================
// Mobile Menu Toggle
// ===========================
if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        mobileMenu.classList.toggle("active");
        menuToggle.classList.toggle("fa-bars");
        menuToggle.classList.toggle("fa-times");
    });

    mobileMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
            menuToggle.classList.remove("fa-times");
            menuToggle.classList.add("fa-bars");
        });
    });

    document.addEventListener("click", (e) => {
        if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.classList.remove("active");
            menuToggle.classList.remove("fa-times");
            menuToggle.classList.add("fa-bars");
        }
    });
}


// ===========================
// Search Icon - Cool Dropdown Search
// ===========================
if (searchIcon) {
    // Create search overlay
    const searchOverlay = document.createElement('div');
    searchOverlay.id = 'searchOverlay';
    searchOverlay.innerHTML = `
        <div class="search-box">
            <div class="search-input-wrapper">
                <i class="fas fa-search"></i>
                <input type="text" id="searchInput" placeholder="Search for marine life, zones, threats..." autofocus>
                <button id="searchCloseBtn"><i class="fas fa-times"></i></button>
            </div>
            <div class="search-suggestions" id="searchSuggestions">
                <div class="suggestion-item" data-target="#marine-life">🐋 Marine Life</div>
                <div class="suggestion-item" data-target="#ocean-zones">🌊 Ocean Zones</div>
                <div class="suggestion-item" data-target="#ocean-threats">⚠️ Ocean Threats</div>
                <div class="suggestion-item" data-target="#gallery">📸 Gallery</div>
                <div class="suggestion-item" data-target="#about">📖 About Ocean</div>
                <div class="suggestion-item" data-target="#footer">📞 Contact</div>
            </div>
            <div class="search-results" id="searchResults"></div>
        </div>
    `;
    document.body.appendChild(searchOverlay);

    const searchInput = document.getElementById('searchInput');
    const searchCloseBtn = document.getElementById('searchCloseBtn');
    const searchResults = document.getElementById('searchResults');
    const searchSuggestions = document.getElementById('searchSuggestions');

    // Open search
    searchIcon.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        setTimeout(() => {
            searchInput.focus();
        }, 300);
        document.body.style.overflow = 'hidden';
    });

    // Close search
    function closeSearch() {
        searchOverlay.classList.remove('active');
        searchInput.value = '';
        searchResults.innerHTML = '';
        searchResults.style.display = 'none';
        searchSuggestions.style.display = 'flex';
        document.body.style.overflow = 'auto';
    }

    searchCloseBtn.addEventListener('click', closeSearch);

    searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) {
            closeSearch();
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSearch();
        }
    });

    // Search functionality
    const searchData = [
        { name: 'Blue Whale', category: 'Marine Life', target: '#marine-life', icon: '🐋' },
        { name: 'Dolphin', category: 'Marine Life', target: '#marine-life', icon: '🐬' },
        { name: 'Shark', category: 'Marine Life', target: '#marine-life', icon: '🦈' },
        { name: 'Sea Turtle', category: 'Marine Life', target: '#marine-life', icon: '🐢' },
        { name: 'Jellyfish', category: 'Marine Life', target: '#marine-life', icon: '🪼' },
        { name: 'Clownfish', category: 'Marine Life', target: '#marine-life', icon: '🐠' },
        { name: 'Sunlight Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '☀️' },
        { name: 'Twilight Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '🌅' },
        { name: 'Midnight Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '🌙' },
        { name: 'Abyssal Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '🌊' },
        { name: 'Hadal Zone', category: 'Ocean Zones', target: '#ocean-zones', icon: '🏔️' },
        { name: 'Plastic Pollution', category: 'Threats', target: '#ocean-threats', icon: '♻️' },
        { name: 'Climate Change', category: 'Threats', target: '#ocean-threats', icon: '🌡️' },
        { name: 'Overfishing', category: 'Threats', target: '#ocean-threats', icon: '🎣' },
        { name: 'About Ocean', category: 'General', target: '#about', icon: '📖' },
        { name: 'Gallery', category: 'General', target: '#gallery', icon: '📸' },
        { name: 'Contact', category: 'General', target: '#footer', icon: '📞' },
    ];

    searchInput.addEventListener('input', function() {
        const query = this.value.toLowerCase().trim();
        
        if (query === '') {
            searchResults.innerHTML = '';
            searchResults.style.display = 'none';
            searchSuggestions.style.display = 'flex';
            return;
        }

        const results = searchData.filter(item => 
            item.name.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );

        if (results.length > 0) {
            searchSuggestions.style.display = 'none';
            searchResults.style.display = 'block';
            searchResults.innerHTML = results.map(item => `
                <div class="search-result-item" data-target="${item.target}">
                    <span class="result-icon">${item.icon}</span>
                    <div class="result-info">
                        <span class="result-name">${item.name}</span>
                        <span class="result-category">${item.category}</span>
                    </div>
                </div>
            `).join('');

            // Click on result
            document.querySelectorAll('.search-result-item').forEach(el => {
                el.addEventListener('click', function() {
                    const target = this.dataset.target;
                    closeSearch();
                    setTimeout(() => {
                        document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
                    }, 300);
                });
            });
        } else {
            searchResults.style.display = 'block';
            searchResults.innerHTML = `
                <div class="search-no-result">
                    <span>🔍</span>
                    <p>No results found for "<strong>${query}</strong>"</p>
                    <small>Try searching for marine life, zones, or threats</small>
                </div>
            `;
        }
    });

    // Click on suggestion
    document.querySelectorAll('.suggestion-item').forEach(item => {
        item.addEventListener('click', function() {
            const target = this.dataset.target;
            closeSearch();
            setTimeout(() => {
                document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
            }, 300);
        });
    });
}
// ===========================
// Theme Toggle (Light/Dark Mode)
// ===========================
if (themeToggle) {
    const savedTheme = localStorage.getItem("oceanTheme");
    if (savedTheme === "light") {
        document.body.classList.add("light-mode");
        themeToggle.classList.remove("fa-moon");
        themeToggle.classList.add("fa-sun");
    }

    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeToggle.classList.remove("fa-moon");
            themeToggle.classList.add("fa-sun");
            localStorage.setItem("oceanTheme", "light");
        } else {
            themeToggle.classList.remove("fa-sun");
            themeToggle.classList.add("fa-moon");
            localStorage.setItem("oceanTheme", "dark");
        }
    });
}

// ===========================
// Modal System
// ===========================
function openModal(title, description) {
    if (modal) {
        document.getElementById("modalTitle").textContent = title;
        document.getElementById("modalDesc").textContent = description;
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeModal() {
    if (modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

if (modal) {
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            closeModal();
        }
    });
}

// ===========================
// Lightbox System
// ===========================
function openLightbox(element) {
    if (lightbox) {
        const img = element.querySelector("img");
        const caption = element.querySelector(".gallery-overlay span");

        if (img) {
            document.getElementById("lightboxImg").src = img.src;
            document.getElementById("lightboxImg").alt = img.alt;
        }

        if (caption) {
            document.getElementById("lightboxCaption").textContent = caption.textContent;
        }

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    }
}

function closeLightbox() {
    if (lightbox) {
        lightbox.classList.remove("active");
        document.body.style.overflow = "auto";
    }
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeLightbox();
    }
});

// ===========================
// Newsletter Subscription
// ===========================
if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        const email = emailInput.value.trim();

        if (email) {
            const successMessage = document.createElement("p");
            successMessage.textContent = "✅ Thank you for subscribing! 🌊";
            successMessage.style.color = "#00C2FF";
            successMessage.style.marginTop = "10px";
            successMessage.style.fontSize = "14px";

            const oldMessage = newsletterForm.querySelector(".subscribe-success");
            if (oldMessage) {
                oldMessage.remove();
            }

            successMessage.classList.add("subscribe-success");
            newsletterForm.appendChild(successMessage);
            emailInput.value = "";

            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        }
    });
}

// ===========================
// Counter Animation for Stats
// ===========================
const counters = document.querySelectorAll(".count-num");

const animateCounter = (element, target, suffix = "") => {
    let current = 0;
    const increment = target > 100 ? Math.ceil(target / 60) : 1;
    const duration = 1500;
    const steps = 60;
    const stepTime = duration / steps;

    const counterInterval = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(counterInterval);
        }
        element.textContent = current.toLocaleString() + suffix;
    }, stepTime);
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const card = entry.target;
            const numElement = card.querySelector(".count-num");
            if (numElement && !card.dataset.counted) {
                const target = parseInt(card.dataset.count);
                const suffix = card.querySelector("h3")?.textContent.includes("%") ? "%" :
                              card.querySelector("h3")?.textContent.includes("+") ? "+" : "";
                animateCounter(numElement, target, suffix);
                card.dataset.counted = "true";
            }
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => {
    const card = counter.closest(".card");
    if (card) {
        observer.observe(card);
    }
});

// ===========================
// Smooth Scroll for Navigation Links
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        const href = this.getAttribute("href");
        if (href === "#") return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// ===========================
// Threat Item Click - Show Detail
// ===========================
document.querySelectorAll(".threat-item").forEach(item => {
    item.addEventListener("click", function() {
        const threatType = this.dataset.threat;
        const details = {
            "plastic": {
                title: "Plastic Pollution",
                desc: "Every year, 8 million tons of plastic enter our oceans. This plastic harms marine life through ingestion and entanglement, and breaks down into microplastics that enter the food chain."
            },
            "climate": {
                title: "Climate Change",
                desc: "Ocean temperatures have risen by 0.6°C on average. This causes coral bleaching, melting polar ice caps, rising sea levels, and changes in marine species distribution."
            },
            "fishing": {
                title: "Overfishing",
                desc: "90% of global fish stocks are either fully exploited or overfished. This disrupts marine food webs and threatens the livelihoods of millions who depend on fishing."
            }
        };

        const detail = details[threatType];
        if (detail) {
            openModal(detail.title, detail.desc);
        }
    });
});

// ===========================
// Console Welcome Message
// ===========================
console.log("%c🌊 Ocean Explorer", "font-size: 24px; font-weight: bold; color: #00C2FF;");
console.log("%cExplore the beauty of our oceans and help protect our blue planet!", "font-size: 14px; color: #d8e6ef;");
console.log("%c🐠🐋🐢🐬🐙🦈🐡", "font-size: 20px;");