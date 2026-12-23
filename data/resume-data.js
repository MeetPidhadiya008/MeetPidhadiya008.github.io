// Single source of truth for Meet Pidhadiya's Resume (resume.html).
// To switch to a PDF resume anytime, double-click `update-resume.bat` (or drag & drop your PDF onto it).
// To edit the structured HTML resume text directly, update the fields in RESUME_DATA below.

const RESUME_CONFIG = {
  "mode": "html",
  "pdfPath": "assets/resume.pdf",
  "updatedAt": "2026-12-23"
};

const RESUME_DATA = {
  "name": "PIDHADIYA MEET",
  "phone": "+91 6355971775",
  "email": "meetpidhadiya008@gmail.com",
  "linkedinUrl": "https://www.linkedin.com/in/meetpidhadiya/",
  "linkedinLabel": "linkedin.com/in/meetpidhadiya",
  "githubUrl": "https://github.com/MeetPidhadiya008",
  "githubLabel": "github.com/MeetPidhadiya008",
  "summary": "Motivated Computer Science graduate with a strong foundation in Python and modern web technologies including HTML, CSS, and JavaScript. Hands-on experience with backend frameworks such as Django and FastAPI, along with working knowledge of AWS for cloud-based solutions. Passionate about problem-solving and continuous learning, eager to apply technical skills to solve real-world challenges and contribute to innovative projects.",
  "skills": [
    {
      "label": "Languages & Frameworks",
      "value": "Python, Django, FastAPI, JavaScript, HTML/CSS, Bootstrap"
    },
    {
      "label": "Cloud Platforms",
      "value": "AWS"
    },
    {
      "label": "Data & ML Libraries",
      "value": "Pandas, Scikit-learn, OpenCV, Keras"
    },
    {
      "label": "Tools",
      "value": "Git, GitHub, Postman, PostgreSQL"
    }
  ],
  "experience": [
    {
      "title": "Codevibe Innovation",
      "subtitle": "Python Developer Intern",
      "period": "Dec 2025 – Apr 2026",
      "bullets": [
        "Gained hands-on experience building a Django-based e-commerce application covering backend development, database management, and user authentication.",
        "Implemented features including product listing, shopping cart, and an order management system.",
        "Worked with Django ORM to perform efficient database operations and queries.",
        "Improved problem-solving, debugging, and writing clean, maintainable code.",
        "Gained understanding of project structure, MVT architecture, and the full development lifecycle.",
        "Collaborated on real-world project tasks and applied code optimization techniques.",
        "Technologies: Python, Django, HTML, CSS, PostgreSQL, Git."
      ]
    }
  ],
  "projects": [
    {
      "title": "Fruitables – E-Commerce Web Application",
      "meta": "Python, Django",
      "bullets": [
        "Developed a full-featured web-based e-commerce application using the Django framework.",
        "Designed and implemented product listing, category management, and shopping cart functionality.",
        "Built a user authentication system including login, registration, and logout flows.",
        "Developed an order management system to handle user orders and the checkout process.",
        "Integrated Django ORM for efficient database operations and data handling.",
        "Created responsive frontend pages using HTML and CSS with form validation and user input processing."
      ]
    },
    {
      "title": "Emotion Detection System",
      "meta": "Python, OpenCV, Keras",
      "bullets": [
        "Designed and implemented a deep learning model to recognize emotions from text and facial expressions.",
        "Enabled sentiment analysis capabilities for applications such as customer feedback and user experience improvement.",
        "Gained practical experience with computer vision and NLP techniques."
      ]
    }
  ],
  "certifications": [
    "Building Generative AI-Powered Applications with Python",
    "Exploratory Data Analysis for Machine Learning",
    "AWS Cloud Technical Essentials",
    "Introduction to Software Engineering",
    "Ethical Hacking Essentials (EHE)"
  ],
  "education": [
    {
      "title": "Bachelor of Technology – Computer Engineering (B.Tech)",
      "subtitle": "LJ University, Ahmedabad",
      "period": "2022 – 2026"
    },
    {
      "title": "Higher Secondary Certificate (12 Science)",
      "subtitle": "Sanskar Vidhyalaya",
      "period": "2020 – 2022"
    }
  ]
};

if (typeof window !== "undefined") {
  window.RESUME_CONFIG = RESUME_CONFIG;
  window.RESUME_DATA = RESUME_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { RESUME_CONFIG, RESUME_DATA };
}
