// Single source of truth for Meet Pidhadiya's Portfolio.
// Public GitHub repositories from @MeetPidhadiya008 are auto-synced at runtime in js/app.js.

const PORTFOLIO_DATA = {
  "meta": {
    "isSampleData": false,
    "themeDefault": "dark",
    "accentPreset": "teal"
  },
  "profile": {
    "name": "Meet Pidhadiya",
    "initials": "MP",
    "role": "Python & Full-Stack Developer",
    "headline": "Python Developer (Django, FastAPI) & Computer Engineering Graduate (B.Tech '26) | Full-Stack Web Apps, ML/OpenCV & AWS",
    "availability": "Open to Python, Backend & Full-Stack Roles",
    "location": "Ahmedabad, Gujarat, India",
    "bio": "Motivated Computer Science graduate (B.Tech Computer Engineering, LJ University 2022–2026) with a strong foundation in Python and modern web technologies including HTML, CSS, JavaScript, and Bootstrap. Hands-on internship experience building Django and PostgreSQL e-commerce systems, FastAPI backends, deep learning models, and AWS cloud-ready solutions.",
    "aboutHighlights": [
      "Python Developer Intern at Codevibe Innovation (Dec 2025 – Apr 2026) working on Django MVT e-commerce applications",
      "Built 5 public GitHub projects spanning Django E-Commerce, Deep Learning Emotion Detection, Python CLI Systems, PDF TTS & Web Portals",
      "Certified in Generative AI with Python, Exploratory Data Analysis, AWS Cloud Technical Essentials & Ethical Hacking Essentials"
    ],
    "email": "meetpidhadiya008@gmail.com",
    "phone": "+91 6355971775",
    "linkedinUrl": "https://www.linkedin.com/in/meetpidhadiya/",
    "githubUrl": "https://github.com/MeetPidhadiya008",
    "websiteUrl": "https://meetpidhadiya008.github.io/",
    "resumeUrl": "resume.html",
    "stats": [
      {
        "label": "Projects Built",
        "value": "5"
      },
      {
        "label": "Internship",
        "value": "Codevibe"
      },
      {
        "label": "Certifications",
        "value": "5"
      },
      {
        "label": "B.Tech CSE",
        "value": "2022–26"
      }
    ]
  },
  "projects": [
    {
      "id": "fruitables-django-ecommerce",
      "title": "Fruitables — Full-Stack Django E-Commerce Platform",
      "tagline": "Complete web-based grocery & produce e-commerce platform with auth, filtering, cart, wishlist, coupons, and order checkout.",
      "category": "Full Stack",
      "year": "2026",
      "featured": true,
      "status": "GitHub & Resume",
      "role": "Python / Django Developer",
      "timeline": "Internship & Academic Build",
      "image": "assets/projects/project-fruitables.svg",
      "summary": "Developed a full-featured e-commerce web application using Python and the Django MVT framework, implementing product catalog management, multi-attribute filtering, user authentication, shopping cart, wishlist, coupon discounts, and order processing.",
      "problem": "E-commerce storefronts require clean relational modeling for product variants, persistent shopping carts, secure user sessions, and structured order-to-checkout tracking.",
      "solution": "Architected modular Django models (app_user, Category, Colour_fillter, size_fillter, new_products, Cart, CartItem, Wishlist, Coupon, and Order) backed by Django ORM migrations and a responsive Bootstrap/SCSS storefront.",
      "impact": "Delivered end-to-end storefront and admin flows with 27 structured database migrations and full checkout tracking.",
      "highlights": [
        "User authentication system covering registration, login, logout, and password recovery",
        "Product catalog with category, colour, and size filters plus Django admin management",
        "Persistent shopping cart, wishlist, coupon validation, and order payment status management"
      ],
      "techStack": [
        "Python",
        "Django",
        "Django ORM",
        "HTML5",
        "CSS3 / SCSS",
        "Bootstrap",
        "JavaScript",
        "SQLite"
      ],
      "liveUrl": "",
      "githubUrl": "https://github.com/MeetPidhadiya008/Fruitables"
    },
    {
      "id": "emotion-detection-dl",
      "title": "Emotion Detection System (Facial & Sentiment ML)",
      "tagline": "Deep learning emotion recognition pipeline using MobileNet transfer learning, Keras, OpenCV, and sentiment datasets.",
      "category": "AI & Data",
      "year": "2026",
      "featured": true,
      "status": "GitHub & Resume",
      "role": "ML & Python Developer",
      "timeline": "Deep Learning Project",
      "image": "assets/projects/project-emotion.svg",
      "summary": "Designed and implemented a deep learning system to classify emotions across 7 categories from facial expressions and text sentiment data, enabling customer feedback analysis and UX insights.",
      "problem": "Manual evaluation of user emotions and customer feedback is time-consuming and hard to scale across visual and text channels.",
      "solution": "Built a Keras/TensorFlow MobileNet transfer-learning classifier with ImageDataGenerator augmentation (zoom, shear, horizontal flip, rescaling) compiled with Adam and categorical cross-entropy, complemented by OpenCV and NLP datasets.",
      "impact": "Supports automated 7-class emotion recognition combining computer vision and sentiment analysis workflows.",
      "highlights": [
        "Transfer learning model built on pre-trained MobileNet CNN with custom 7-class softmax head",
        "Image augmentation pipeline using ImageDataGenerator for robust facial expression training",
        "Applied computer vision (OpenCV / Keras) and NLP sentiment analysis techniques"
      ],
      "techStack": [
        "Python",
        "Keras",
        "TensorFlow",
        "MobileNet",
        "OpenCV",
        "Pandas",
        "NumPy",
        "Jupyter Notebook"
      ],
      "liveUrl": "",
      "githubUrl": "https://github.com/MeetPidhadiya008/Emotion-Detection"
    },
    {
      "id": "gujrat-tour-portal",
      "title": "Gujrat Tour — Cultural & Destination Travel Portal",
      "tagline": "Multi-page tourism showcase highlighting Gujarat's heritage monuments, temples, beaches, wildlife sanctuaries, and cities.",
      "category": "Frontend & UI",
      "year": "2026",
      "featured": true,
      "status": "Public on GitHub",
      "role": "Frontend Developer",
      "timeline": "Web Design Build",
      "image": "assets/projects/project-gujrat-tour.svg",
      "summary": "Created a multi-page static travel website showcasing Gujarat's tourism landscape with dedicated destination guides for Ahmedabad, Gandhinagar, Dwarka, and Junagadh alongside themed heritage and nature pages.",
      "problem": "Visitors looking to explore Gujarat often navigate scattered sources for historical forts, pilgrimage temples, beaches, and wildlife reserves.",
      "solution": "Structured 12+ interconnected HTML5 and CSS3 pages (Tourism.html, AboutGujarat.html, HistoricalPlaces.html, ReligiousSites.html, Beaches.html, Sanctuary.html, Waterfall.html, and city pages) paired with landmark photography.",
      "impact": "Brings together Gujarat's heritage, spiritual landmarks, beaches, and wildlife destinations in one navigable portal.",
      "highlights": [
        "Dedicated city guides for Ahmedabad, Gandhinagar, Dwarka, and Junagadh",
        "Category navigation across Historical Places, Religious Sites, Beaches, Sanctuaries & Waterfalls",
        "Curated visual showcase featuring Rani ki Vav, Great Rann of Kutch, Sabarmati Ashram, Somnath & Sasan Gir"
      ],
      "techStack": [
        "HTML5",
        "CSS3",
        "Multi-Page Architecture",
        "Responsive Media"
      ],
      "liveUrl": "",
      "githubUrl": "https://github.com/MeetPidhadiya008/Gujrat_Tour"
    },
    {
      "id": "restaurant-management-system",
      "title": "Restaurant Management System (Multi-Cuisine CLI)",
      "tagline": "Object-oriented Python console system for Gujarati, Punjabi & Chinese menu ordering and itemized bill checkout.",
      "category": "Backend & Tools",
      "year": "2026",
      "featured": false,
      "status": "Public on GitHub",
      "role": "Python Developer",
      "timeline": "Core Python Project",
      "image": "assets/projects/project-restaurant.svg",
      "summary": "Developed an interactive Python CLI application using OOP principles to manage multi-cuisine restaurant menus, track quantity-based customer orders, and process bill payments.",
      "problem": "Console-based POS and ordering workflows require clean separation of cuisine menus, input validation, and accurate item accumulation before billing.",
      "solution": "Implemented the RestaurantManagementSystem class with dedicated menu and order dictionaries for Gujarati, Punjabi, and Chinese cuisines, numeric choice validation, and an integrated payment workflow.",
      "impact": "Automates multi-cuisine order collection and itemized billing inside a clean object-oriented Python module.",
      "highlights": [
        "Organized Gujarati, Punjabi, and Chinese cuisine menus with unit pricing",
        "Interactive CLI loop supporting multi-item quantities and validation",
        "Consolidated payment calculation and seamless return to main ordering menu"
      ],
      "techStack": [
        "Python",
        "OOP",
        "CLI Interface",
        "Dictionaries & State Management"
      ],
      "liveUrl": "",
      "githubUrl": "https://github.com/MeetPidhadiya008/RestaurantManagementSystem"
    },
    {
      "id": "pdf-reader-tts",
      "title": "PDF Reader — Automated Document Text-to-Speech",
      "tagline": "Python & Jupyter utility extracting PDF page text via pypdf and reading documents aloud offline with pyttsx3.",
      "category": "AI & Data",
      "year": "2026",
      "featured": false,
      "status": "Public on GitHub",
      "role": "Python Developer",
      "timeline": "Automation Utility",
      "image": "assets/projects/project-pdf-reader.svg",
      "summary": "Built an offline document accessibility tool in Python that parses PDF pages with pypdf, cleans line breaks for fluent phrasing, and converts extracted text into configurable speech output using pyttsx3.",
      "problem": "Long PDF documents can cause screen fatigue and are inconvenient for hands-free listening without external cloud speech APIs.",
      "solution": "Integrated pypdf's PdfReader with text normalization and the offline pyttsx3 speech synthesis engine featuring adjustable speaking rate and volume properties.",
      "impact": "Provides instant offline audio playback of PDF pages for study and accessibility workflows.",
      "highlights": [
        "Selective page extraction from PDF documents via pypdf",
        "Line-break cleanup and text formatting for natural spoken narration",
        "Offline speech synthesis using pyttsx3 with configurable speed and volume"
      ],
      "techStack": [
        "Python",
        "pypdf",
        "pyttsx3",
        "Jupyter Notebook",
        "Text-to-Speech"
      ],
      "liveUrl": "",
      "githubUrl": "https://github.com/MeetPidhadiya008/PDF_Reader"
    }
  ],
  "skills": [
    {
      "group": "Languages & Web Frameworks",
      "items": [
        "Python",
        "Django",
        "FastAPI",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Bootstrap",
        "SCSS"
      ]
    },
    {
      "group": "Data, ML & Computer Vision",
      "items": [
        "Pandas",
        "Scikit-learn",
        "OpenCV",
        "Keras",
        "TensorFlow / MobileNet",
        "Exploratory Data Analysis",
        "NLP & Sentiment Analysis"
      ]
    },
    {
      "group": "Databases & Cloud",
      "items": [
        "PostgreSQL",
        "SQLite",
        "Django ORM",
        "AWS (Cloud Technical Essentials)",
        "MVT Architecture"
      ]
    },
    {
      "group": "Developer Tools & Practices",
      "items": [
        "Git",
        "GitHub",
        "Postman",
        "REST API Testing",
        "Jupyter Notebook",
        "Debugging & Code Optimization"
      ]
    }
  ],
  "experience": [
    {
      "role": "Python Developer Intern",
      "organization": "Codevibe Innovation",
      "period": "Dec 2025 – Apr 2026",
      "location": "India",
      "summary": "Gained hands-on experience building a Django-based e-commerce application covering backend development, database management, and user authentication using MVT architecture.",
      "achievements": [
        "Implemented core e-commerce features including product listing, shopping cart, and order management system",
        "Worked with Django ORM and PostgreSQL to perform efficient database operations and queries",
        "Improved debugging, clean maintainable coding, and full development lifecycle collaboration using Git"
      ]
    }
  ],
  "education": [
    {
      "degree": "Bachelor of Technology – Computer Engineering (B.Tech)",
      "institution": "LJ University, Ahmedabad",
      "period": "2022 – 2026",
      "details": "Computer Engineering undergraduate focused on Python backend engineering, full-stack web development, databases, machine learning, and cloud fundamentals."
    },
    {
      "degree": "Higher Secondary Certificate (12 Science)",
      "institution": "Sanskar Vidhyalaya",
      "period": "2020 – 2022",
      "details": "Completed Higher Secondary education in the Science stream."
    }
  ],
  "certifications": [
    "Building Generative AI-Powered Applications with Python",
    "Exploratory Data Analysis for Machine Learning",
    "AWS Cloud Technical Essentials",
    "Introduction to Software Engineering",
    "Ethical Hacking Essentials (EHE)"
  ]
};

if (typeof window !== "undefined") {
  window.PORTFOLIO_DATA = PORTFOLIO_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = PORTFOLIO_DATA;
}
