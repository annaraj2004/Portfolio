// ============================================
// EMAILJS INIT (must be first)
// ============================================

emailjs.init("c9vTFYNUX5r6JdZIA");


// ============================================
// PROJECT DATA
// ============================================

const projectsData = [
    {
        title: "Employee Face Detection & Door Lock System",
        tech: "Raspberry Pi, Django, FaceNet, Python",
        description: "A Raspberry Pi–based facial recognition access control system.",
        category: "iot",
        icon: "🔐",
        details: [
            "Real-time FaceNet recognition",
            "Django REST attendance API",
            "Raspberry Pi door control",
            "Admin dashboard logs",
            "Secure authentication"
        ]
    },
    {
        title: "LeafCare AI – Smart Farming Hub",
        tech: "Python, Flask/Django, OpenCV, TensorFlow, MobileNetV2",
        description: "An AI-based plant disease detection system designed for smart agriculture.",
        category: "ai",
        icon: "🌿",
        details: [
            "Real-time plant disease prediction using CNN (MobileNetV2)",
            "Image processing with OpenCV for leaf analysis",
            "Offline-capable web dashboard for rural usability",
            "Disease insights with treatment recommendations",
            "Smart agriculture support without internet dependency",
            "User-friendly interface for farmers"
        ]
    },
    {
        title: "Library Management System",
        tech: "Java, Swing, MySQL",
        description: "Java Swing CRUD library system.",
        category: "java",
        icon: "📚",
        details: [
            "Swing desktop GUI",
            "Full CRUD operations",
            "MySQL backend",
            "Admin dashboard",
            "Book issue tracking"
        ]
    },
    {
        title: "Spam Detection System",
        tech: "Python, Scikit-learn",
        description: "ML spam classifier.",
        category: "ml",
        icon: "📧",
        details: [
            "Logistic Regression model",
            "TF-IDF processing",
            "High accuracy detection",
            "Feature engineering",
            "Simple UI"
        ]
    },
    {
        title: "Railway Reservation System",
        tech: "HTML, CSS, JS",
        description: "Interactive reservation UI.",
        category: "web",
        icon: "🚂",
        details: [
            "Responsive frontend",
            "Dynamic pricing",
            "Form validation",
            "Seat UI",
            "Modern UX"
        ]
    }
];


// ============================================
// TYPING ANIMATION
// ============================================

const typingText = document.getElementById('typingText');
const name = "Annaraj Mulagund";
let charIndex = 0;

function typeWriter() {
    typingText.textContent = name.substring(0, charIndex);
    if (charIndex < name.length) {
        charIndex++;
        setTimeout(typeWriter, 100);
    }
}

window.addEventListener('load', () => setTimeout(typeWriter, 800));


// ============================================
// EMAILJS CONTACT FORM
// ============================================

const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const submitButton = contactForm.querySelector('button');
    submitButton.textContent = "Sending...";
    submitButton.disabled = true;

    const formData = {
        from_name: document.getElementById('name').value,
        from_email: document.getElementById('email').value,
        reply_to: document.getElementById('email').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    try {
        await emailjs.send(
            'service_h4t7333',
            'template_yjo86m2',
            formData
        );

        formMessage.textContent = "✅ Message sent successfully!";
        formMessage.className = "form-message success";
        formMessage.style.display = "block";

        contactForm.reset();

    } catch (error) {
        console.error("EmailJS Error:", error);

        formMessage.textContent = "❌ Error sending message. Check console.";
        formMessage.className = "form-message error";
        formMessage.style.display = "block";
    }

    submitButton.textContent = "Send Message";
    submitButton.disabled = false;
});


// ============================================
// CONSOLE MESSAGE
// ============================================

console.log('%c👋 Portfolio Loaded', 'color:#00d4ff;font-size:16px;font-weight:bold');
// ============================================
// SKILL BAR ANIMATION
// ============================================

const skillBars = document.querySelectorAll('.skill-progress');

function animateSkillBars() {
    skillBars.forEach(bar => {
        const width = bar.getAttribute('data-width');
        bar.style.width = width + '%';
    });
}

const skillsSection = document.querySelector('.skills');

if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    observer.observe(skillsSection);
}

// ============================================
// PROJECT FILTERING
// ============================================

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});


// ============================================
// PROJECT MODAL
// ============================================

const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.view-project').forEach(button => {
    button.addEventListener('click', () => {
        const index = button.dataset.project;
        const project = projectsData[index];

        modalBody.innerHTML = `
            <h2>${project.icon} ${project.title}</h2>
            <p><strong>Tech:</strong> ${project.tech}</p>
            <p>${project.description}</p>
            <ul>
                ${project.details.map(d => `<li>${d}</li>`).join('')}
            </ul>
        `;

        modal.classList.add('active');
    });
});

modalClose.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('active');
});

