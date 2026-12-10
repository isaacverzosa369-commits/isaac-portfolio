export interface Project {
  slug: string
  title: string
  category: string
  description: string
  features: string[]
  technologies: string[]
  image?: string
  imageSize?: { width: number; height: number }
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'agms', title: 'AGMS', category: 'Academic Grade Management System',
    image: 'images/projects/agms.png',
    description: 'A web-based grade management system for the College of Arts and Sciences at Samar State University. Administrators, chairpersons, instructors, and students have role-based access to grade submission, verification, approval, and academic monitoring workflows.',
    features: ['Role-based access', 'Grade submission, verification, and approval', 'Academic monitoring'],
    technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'Sequelize', 'JWT'],
  },
  {
    slug: 'swiftbuy', title: 'SwiftBuy', category: 'E-Commerce Web Application',
    image: 'images/projects/swiftbuy.png',
    imageSize: { width: 1919, height: 1079 },
    description: 'An e-commerce web application with product listings backed by MySQL. Users can browse available products, and administrators can add products and update their information.',
    features: ['Product catalog and browsing', 'Admin product management', 'MySQL-backed product listings'],
    technologies: ['PHP', 'HTML5', 'CSS3', 'JavaScript', 'MySQL', 'XAMPP'],
  },
  {
    slug: 'dasig', title: 'DASIG', category: 'Disaster Alert and Emergency Response Mobile Application',
    image: 'images/projects/dasig-preview.jpg',
    imageSize: { width: 1504, height: 1648 },
    description: 'A mobile application designed to connect residents, emergency responders, dispatchers, and administrators during disaster alerts and emergency response.',
    features: ['Disaster alerts', 'Emergency response coordination'],
    technologies: ['Flutter (Dart)', 'Firebase', 'Cloudinary', 'Leaflet.js'],
  },
  {
    slug: 'snapfix', title: 'SnapFix', category: 'Classroom Maintenance Reporting System',
    image: 'images/projects/snapfix.jpg',
    demo: 'https://snapfix-2026.freedev.app/',
    description: 'A web-based classroom maintenance reporting system for Samar State University. It supports role-based access, real-time reporting, media uploads, emergency notifications, repair tracking, and analytics dashboards.',
    features: ['Role-based access', 'Real-time reports with media uploads', 'Emergency notifications', 'Repair tracking', 'Analytics dashboards'],
    technologies: ['React.js', 'Vite', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Cloudinary'],
  },
]
