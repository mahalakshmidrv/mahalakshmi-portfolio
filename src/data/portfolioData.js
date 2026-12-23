// Existing static assets in public/assets/:
// - /assets/profile-photo.jpg
// - /assets/Mahalakshmi_D_Resume.pdf
export const me = {
  name: 'Mahalakshmi D',
  photo: '/assets/profile-photo.jpg',
  photoAlt: 'Mahalakshmi D - Profile Photo',
  resume: '/assets/Mahalakshmi_D_Resume.pdf',
  resumeFilename: 'Mahalakshmi_D_Resume.pdf',
  tagline: 'Data Analyst | AI & Data Science | Machine Learning | Full Stack Development',
  degree: 'B.Tech – Artificial Intelligence and Data Science',
  college: 'Prathyusha Engineering College',
  location: 'Tiruvallur, Tamil Nadu, India',
  email: 'mahalakshmi.drv@gmail.com',
  phone: '+91 6383339705',
  github: 'https://github.com/mahalakshmidrv',
  linkedin: 'https://www.linkedin.com/in/mahalakshmi-d-998083355/',
}

export const education = [
  {
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    institution: 'Prathyusha Engineering College, Tiruvallur',
    period: 'June 2024 – Present',
  },
  {
    degree: 'Higher Secondary (HSSLC)',
    institution: 'Shakthi Public School, Tiruttani',
    detail: '79%',
  },
  {
    degree: 'SSLC',
    institution: 'Shakthi Public School, Tiruttani',
    detail: '86%',
  },
]

export const skillHighlights = [
  'Python',
  'SQL',
  'Pandas',
  'Scikit-learn',
  'TensorFlow',
  'MongoDB',
  'Docker',
]

export const skills = {
  Programming: 'Python, SQL, JavaScript, HTML5, CSS3',
  'Data Analytics':
    'Pandas, NumPy, Matplotlib, Seaborn, EDA, Data Cleaning, Data Preprocessing, Data Visualization',
  'Machine Learning and AI':
    'Scikit-learn, TensorFlow, Keras, CNN, OpenCV, Computer Vision, Regression, Classification, Predictive Modeling, Model Evaluation, Generative AI, Prompt Engineering',
  'Databases and Backend': 'SQL, SQLite, MongoDB, FastAPI',
  'Web Development': 'Bootstrap, Progressive Web Apps, Service Workers, IndexedDB',
  'Cloud, DevOps and Tools': 'Docker, Kubernetes, Helm, Minikube, Vertex AI, ServiceNow',
}

const gh = 'https://github.com/mahalakshmidrv/'
const p = (title, cats, desc, tech, repo = '', live = '', label = '', shot = '') => ({
  title,
  cats: cats.split(','),
  desc,
  tech: tech.split(', '),
  repo: repo ? (repo.startsWith('http') ? repo : gh + repo) : '',
  live,
  label,
  shot,
})

export const projects = [
  // Preserved four main projects with their confirmed GitHub and Live Demo URLs
  p(
    'Income & Expense Tracker',
    'Web Development',
    'A personal finance tracking web application to record income and expenses, organize transactions and monitor spending through a simple interface.',
    'HTML, CSS, JavaScript',
    'income-expense-tracker',
    'https://maha-income-expense-tracker.onrender.com/',
    'Milestone Project 01'
  ),
  p(
    'Task Management System',
    'Full Stack',
    'Create, organize, update and manage daily tasks through a convenient interface.',
    'Node.js, Express.js, MongoDB, Mongoose, REST API, JavaScript, Postman',
    'task-management-system',
    'https://task-management-system-dekg.onrender.com/',
    'Milestone Project 02'
  ),
  p(
    'E-Commerce Storefront',
    'Web Development',
    'A responsive storefront for browsing and exploring products, focused on presentation and easy navigation.',
    'HTML, CSS, JavaScript',
    'ecommerce-storefront-advanced',
    'https://maha-ecommerce-store.onrender.com/',
    'Milestone Project 03'
  ),
  p(
    'Women Support and Awareness Portal',
    'Full Stack',
    "A MERN application with information on women's rights, government schemes, support organizations and emergency helplines. Includes an admin dashboard with CRUD, authentication and REST APIs connected to MongoDB.",
    'React.js, Node.js, Express.js, MongoDB, REST API, JWT Authentication, Postman',
    'women-support-and-awareness-portal',
    'https://women-support-and-awareness-portal-1.onrender.com/',
    'Additional Major Project'
  ),
  // Additional projects with verified GitHub repositories (no invented live URLs)
  p(
    'GramSetU – Offline-First Rural Connectivity Platform',
    'AI & Machine Learning,Web Development',
    'An offline-first rural connectivity and farmer-support platform designed to deliver essential information and agricultural assistance in areas with limited connectivity.',
    'Progressive Web Apps, Service Workers, IndexedDB, Python, AI/ML, Offline Storage',
    'https://github.com/mahalakshmidrv/gramsetu-4.0'
  ),
  p(
    'Customer Churn Analysis',
    'Data Science',
    'Exploratory data analysis and predictive modeling project focused on identifying churn patterns and supporting customer retention insights.',
    'Python, Pandas, NumPy, Matplotlib, Seaborn, Scikit-learn, EDA',
    'https://github.com/mahalakshmidrv/Customer-Churn-Analysis'
  ),
  p(
    'Deepfake Detection Using Multimodal Deep Learning',
    'AI & Machine Learning',
    'Deep learning project exploring multimodal analysis techniques to identify manipulated and synthetic media.',
    'Python, TensorFlow, Keras, Deep Learning, Computer Vision, Model Evaluation',
    'https://github.com/mahalakshmidrv/Deepfake-Detection-Using-Multimodal-Deep-Learning'
  ),
  p(
    'SpeechLens AI',
    'AI & Machine Learning',
    'Compares ideal and flawed speech samples and identifies variations with timestamp-based insights.',
    'Python, Streamlit, FFT, MFCC, Audio Processing, Data Visualization',
    'https://github.com/mahalakshmidrv/SpeechLens-AI'
  ),
  p(
    'Cloud File Sharing System',
    'Cloud Computing',
    'Upload, download, manage and share files with authentication and access control.',
    'Python, Flask, SQLite, HTML, CSS, JavaScript',
    'https://github.com/mahalakshmidrv/cloud-file-sharing-system'
  ),
  p(
    'Cloud-Based Student Attendance System',
    'Cloud Computing,Web Development',
    'Teacher login, student management, attendance recording, reports and CSV export.',
    'Python, Flask, SQLite, HTML, CSS, JavaScript',
    'https://github.com/mahalakshmidrv/cloud-based-student-attendance-system'
  ),
  p(
    'Cloud Parking Reservation System',
    'Cloud Computing,Web Development',
    'A Flask-based cloud-ready parking space reservation system with user authentication, role-based access, slot availability search with a visual grid, overlap-safe reservations, automatic hourly pricing, an admin dashboard, JSON REST APIs, and automated tests.',
    'Python, Flask, SQLAlchemy, SQLite, REST API, Bootstrap, HTML, CSS, JavaScript, Docker, pytest',
    'https://github.com/mahalakshmidrv/cloud-parking-reservation-system'
  ),
]

export const dataProjects = [
  'Titanic Survival Prediction',
  'Movie Rating Prediction',
  'Iris Flower Classification',
]

export const internships = [
  {
    org: 'VirtualWorks Lab (by Emogi)',
    role: 'Data Analytics Intern',
    period: '17 June 2026 – 17 July 2026',
    summary:
      '155 hours · Evaluation: 93/100, Grade A. Assignments included data cleaning, geospatial analysis, web traffic analytics, and customer churn analysis.',
  },
  {
    org: 'Thiranex',
    role: 'Data Analytics Intern',
    period: '2 May 2026 – 1 June 2026',
    summary: 'One-month internship in data analytics.',
  },
  {
    org: 'CodSoft',
    role: 'Data Science Intern',
    period: '15 May 2026 – 15 June 2026',
    summary:
      'Worked on Titanic Survival Prediction, Movie Rating Prediction, and Iris Flower Classification.',
  },
  {
    org: 'Web Development Intern (Online)',
    role: 'Web Development Intern',
    period: 'April 2026 – May 2026',
    summary: 'Developed a portfolio, quiz maker, e-commerce prototype, and calculator.',
  },
]

export const certificates = [
  { title: 'IBM SkillsBuild', image: '' },
  { title: 'TCS iON', image: '' },
  { title: 'Google Cloud Skills', image: '' },
  { title: 'AWS Training & Certification', image: '' },
  { title: 'Infosys Springboard', image: '' },
  { title: 'HP LIFE', image: '' },
  { title: 'Forage', image: '' },
  { title: 'NoviTech', image: '' },
  { title: 'Scaler', image: '' },
  { title: 'Simplilearn', image: '' },
  { title: 'MongoDB', image: '' },
  { title: 'ServiceNow', image: '' },
  { title: 'Autodesk Fusion', image: '' },
  { title: 'G-TEC', image: '' },
]

export const leetcodeStats = {
  totalSolved: 107,
  ranking: 'Beats 81.6%',
  totalSubmissions: 340,
  acceptanceRate: '91.2%',
  difficulty: [
    { label: 'Easy', count: 40, key: 'easy' },
    { label: 'Medium', count: 52, key: 'medium' },
    { label: 'Hard', count: 15, key: 'hard' },
  ],
  languages: [
    { name: 'Python', solved: 54 },
    { name: 'Java', solved: 53 },
    { name: 'JavaScript', solved: 53 },
    { name: 'C', solved: 52 },
    { name: 'MySQL', solved: 51 },
  ],
}

export const achievements = [
  {
    title: 'CRYPTAURA 2.0',
    detail: 'Finalist.',
  },
  {
    title: 'SheBuilds Chennai x CCCL Hack (Code & Challenge 3.0)',
    detail: 'Participation.',
  },
  {
    title: "technoVIT'26, VIT Chennai",
    detail: 'Participation.',
  },
]
