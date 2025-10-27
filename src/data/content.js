import ResumePDF from '../assets/MdHasnainRaza_Resume.pdf';
import WinePridiction from '../assets/ProjectImage/WinePrediction.png';
import BrainTumor from '../assets/ProjectImage/BrainTumor.png';
import FoodBuddy from '../assets/ProjectImage/FoodBuddy.png';
import FierceBeauty from '../assets/ProjectImage/Fierce&Beauty.png';
import Realworkstudio from '../assets/ProjectImage/RealworkStudio.png';
export const PROFILE = {
  name: "Md Hasnain Raza",
  role: "MERN Stack Developer",
  location: "Jharkhand, India",
  email: "mdhasnainraza463@gmail.com",
  linkedin: "https://www.linkedin.com/in/md-hasnain-raza/",
  github: "https://github.com/mdhasnainrazaa",
  resume: ResumePDF,
  instagram: "",
  whatsapp:
    "https://wa.me/918252584025?text=Hi%20Md%20Hasnain%20Raza!%20I%20saw%20your%20portfolio%20and%20wanted%20to%20connect."
};



export const SKILLS = {
  Frontend: ["React", "TypeScript", "HTML5", "CSS3", "Tailwind", "Vite"],
  Backend: ["Node.js", "Express", "REST"],
  Database: ["MongoDB", "PostgreSQL", "MySQL"],
  Tools: ["Git", "Jest", "Cypress", "Figma"],
  Cloud: ["Render", "Firebase", "Netlify", "Vercel"]
};
// ...existing code...

export const EDUCATION = [
  {
    degree: "B.Tech in Computer Science and Engineering (Data Science)",
    institution: "C.V. Raman Global University",
    location: "Odisha",
    period: "2022 - 2026",
    score: "CGPA: 8.41/10"
  },
  {
    degree: "Senior Secondary (Science)",
    institution: "St. Xavier College",
    location: "Ranchi",
    period: "2020 - 2022",
    score: "90.4%"
  },
  {
    degree: "Matriculation",
    institution: "Heritage International School",
    location: "Chiyanki",
    period: "2020",
    score: "89.4%"
  }
];
export const ACHIEVEMENTS = [
  {
    title: "A Two-Phase Fine Tuned Xception Model with Explainable AI for Brain Tumor Classification in MRI Images",
    org: "IEEE Xplore",
    link: "https://ieeexplore.ieee.org/document/11052037",
    year: "2025"
  }
];

export const EXPERIENCE = [
  {
  company: "JASIQ Labs",
  role: "Full Stack Developer Intern",
  period: "10 June 2025 - Present",
  location: "Remote",
  highlights: [
    "Developed and deployed the Singrauli Municipal Corporation website using React, ensuring a fully responsive and accurate UI replication of the original site",
    "Built a Learning Management System (LMS) web application to convert Confluence content into an interactive training platform with progress tracking and role-based access",
    "Collaborated with the engineering team on the Training Content Sync Platform to enhance content curation and user experience",
    "Worked on API integration, component optimization, and user interface consistency across modules"
  ],
    links: [{ label: "Site", href: "https://jasiqlabs.com/realworkstudio" }]
},
  {
  company: "Proxenix",
  role: "Web Development Intern",
  period: "June 2025 – July 2025",
  location: "Remote",
  highlights: [
    "Successfully completed a one-month internship focused on web development",
    "Contributed to front-end design and implementation tasks",
    "Demonstrated dedication, consistency, and strong problem-solving skills"
  ],
      links: [{ label: "Site", href: "https://www.proxenix.com/" }]

}

];

// Add this export statement after the existing exports
// ...existing code...

export const PROJECTS = [
  {
    id: 1,
    title: "RealWorkStudio Website",
    type: "Website",
    image:Realworkstudio,
    description: `RealWorkStudio – React.js Platform\nDuring my internship at JasiqLab, I developed RealWorkStudio, a scalable, responsive platform built with React.js. I implemented:\n- Modular, feature-first file structure for maintainability and teamwork\n- Mobile-first responsive design across all breakpoints\n- Reusable components with scoped styling (CSS Modules) and Tailwind utilities\n- Clear separation of UI, business logic, API/services, and hooks\n- Deployment to a live environment with cross-device testing\nThis project strengthened my skills in production-grade frontend architecture, responsive design, and reusable component development.`,
    tech: ["React"],
    live: "https://jasiqlabs.com/realworkstudio",
    repo: "Company issue",
    linkedin: "https://www.linkedin.com/posts/md-hasnain-raza_reactjs-frontend-webdevelopment-activity-7373389552192749568-UQId?utm_source=share&utm_medium=member_desktop&rcm=ACoAAESDgF4B9SasDtvFg0CvWEFFu56P2FnyQ1o"
  },
  {
    id: 2,
    title: "FoodBuddy",
    type: "Web Application",
    image: FoodBuddy,
    description: `Built a MERN + PostgreSQL + JWT Auth application to help CV Raman Global University students easily find reliable mess/tiffin services near campus.

Key Highlights:

- Frontend: React.js with responsive UI, reusable components, and protected routes
- Backend: Node.js + Express.js REST APIs with JWT authentication
- Database: PostgreSQL using Sequelize ORM
- Features: Search & filter services, admin management, secure login, clean responsive interface

This platform solves a real student problem and can be scaled to support other student communities in the future.`,
    tech: [
      "React.js",
      "Tailwind CSS",
      "CSS Modules",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Sequelize ORM",
      "JWT",
      "REST APIs",
      "Git",
      "VS Code"
    ],
    live: "#",
    repo: "https://github.com/mdhasnainrazaa/MessFrontendProject",
    linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7372609720336945152?utm_source=share&utm_medium=member_desktop&rcm=ACoAAESDgF4B9SasDtvFg0CvWEFFu56P2FnyQ1o"
  },
  {
  id: 3,
  title: "Brain Tumor Detection using Deep Learning",
  type: "AI/ML",
  image: BrainTumor,
  description: `Brain Tumor Detection – Deep Learning Model
Developed an AI-driven image classification system for early brain tumor detection using MRI scans. Implemented a hybrid CNN approach combining VGG19 and SVM for high precision and recall across tumor classes.
Key highlights:
- Preprocessing with CLAHE and normalization for image enhancement
- Data augmentation to improve generalization and reduce overfitting
- Model trained using TensorFlow/Keras achieving 99.35% accuracy
- Visual explanations generated with Grad-CAM for interpretability
This project strengthened my expertise in deep learning, medical image analysis, and CNN-based model optimization.`,
  tech: ["Python", "TensorFlow/Keras", "Scikit-learn", "OpenCV", "VGG19", "SVM", "Grad-CAM"],
  live: "#",
  repo: "https://github.com/mdhasnainrazaa/Brain_Tumor_Prediction_DeepLearning",
  linkedin: "https://www.linkedin.com/posts/md-hasnain-raza_machinelearning-deeplearning-healthcareai-activity-7292434971665850370-_oe_?utm_source=share&utm_medium=member_desktop"
}
,
  {
  id: 5,
  title: "Wine Quality Prediction",
  type: "AI/ML",
  image: WinePridiction, // (replace with your video import if available)
  description: `Wine Quality Prediction – Streamlit + KNN Model
A machine learning web app that predicts red wine quality using the K-Nearest Neighbors (KNN) algorithm. Built with Streamlit for an interactive user experience, it allows users to input wine characteristics and get real-time predictions.
Key highlights:
- Uses Red Wine Quality dataset from UCI ML Repository (1,599 samples)
- Data preprocessing with StandardScaler for consistency
- Model trained using KNN (n_neighbors=3) with ~60% accuracy
- Visualized EDA: class distribution, correlation heatmaps
- Pickled model & scaler for deployment on Streamlit
This project strengthened my understanding of ML model deployment, preprocessing, and evaluation in real-world datasets.`,
  tech: ["Python", "Streamlit", "Scikit-learn", "Pandas", "Matplotlib"],
  live: "https://wine-qul-app.streamlit.app/",
  repo: "https://github.com/mdhasnainrazaa/Wine-Quality-Prediction",
},
{
  id: 6,
  title: "Fierce & Flawless – Parlor Website",
  type: "Website",
  image: FierceBeauty, // (replace with your project demo video import if available)
  description: `Fierce & Flawless – Modern Parlor Website
A stylish, elegant, and fully responsive beauty salon website built using HTML, CSS, and JavaScript. The design emphasizes visual appeal, performance, and smooth user experience across all devices.
Key highlights:
- Clean, modern UI with sticky navigation and smooth scrolling
- Service showcase, image gallery, and contact form
- Scroll-to-top functionality and form validation with JavaScript
- Lazy-loaded images for faster performance
- Deployed on GitHub Pages with responsive, mobile-first design
This project enhanced my frontend skills in building pixel-perfect layouts, interactivity with vanilla JavaScript, and performance optimization.`,
  tech: ["HTML", "CSS", "JavaScript"],
  live: "https://mdhasnainrazaa.github.io/fierce-flawless-website/",
  repo: "https://github.com/mdhasnainrazaa/fierce-flawless-website",
}


];



export const CERTIFICATIONS = [
  {
    title: "Sample Certification",
    issuer: "Certification Authority",
    year: "2024",
    image: "/src/assets/certificates/sample-cert.jpg",
    link: "/src/assets/certificates/sample-cert.jpg"
  },
   {
    title: "Sample Certification",
    issuer: "Certification Authority",
    year: "2024",
    image: "/src/assets/certificates/sample-cert.jpg",
    link: "/src/assets/certificates/sample-cert.jpg"
  },
   {
    title: "Sample Certification",
    issuer: "Certification Authority",
    year: "2024",
    image: "/src/assets/certificates/sample-cert.jpg",
    link: "/src/assets/certificates/sample-cert.jpg"
  },
   {
    title: "Sample Certification",
    issuer: "Certification Authority",
    year: "2024",
    image: "/src/assets/certificates/sample-cert.jpg",
    link: "/src/assets/certificates/sample-cert.jpg"
  },
   {
    title: "Sample Certification",
    issuer: "Certification Authority",
    year: "2024",
    image: "/src/assets/certificates/sample-cert.jpg",
    link: "/src/assets/certificates/sample-cert.jpg"
  }
];


