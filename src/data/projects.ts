export interface Project {
  slug: string
  title: string
  category: string
  description: string
  features: string[]
  technologies: string[]
  image: string
  placeholder: boolean
  github?: string
  demo?: string
}

export const projects: Project[] = [
  {
    slug: 'classmate', title: 'ClassMate', category: 'Mobile Application Development',
    description: 'ClassMate is a Flutter-based tutoring application designed to connect students with tutors. It allows users to discover tutors, book tutoring sessions, manage favorites, and communicate through messaging features.',
    features: ['User registration and authentication', 'Tutor discovery and search', 'Session booking', 'Favorites management', 'Real-time messaging', 'User profile management', 'Role-based functionality'],
    technologies: ['Flutter', 'Dart', 'Firebase Authentication', 'Cloud Firestore'],
    image: 'images/projects/classmate-placeholder.svg', placeholder: true,
  },
  {
    slug: 'fitguide', title: 'FitGuide', category: 'Mobile Application Development',
    description: 'FitGuide is a fitness application designed to help users monitor their workouts, track fitness activities, and manage personal fitness progress through a user-friendly mobile interface.',
    features: ['User authentication', 'Fitness dashboard', 'Workout tracking', 'User profiles', 'Activity monitoring', 'Firebase integration'],
    technologies: ['Flutter', 'Dart', 'Firebase', 'Cloud Firestore'],
    image: 'images/projects/fitguide-placeholder.svg', placeholder: true,
  },
  {
    slug: 'rfid-queue', title: 'RFID Queue Management System', category: 'Web Application Development',
    description: 'A web-based queue management system that uses RFID identification to streamline student transactions, organize queues, and improve service processing.',
    features: ['RFID-based student identification', 'Queue number generation', 'Real-time queue updates', 'Staff dashboard', 'Student status monitoring', 'Queue display interface'],
    technologies: ['React', 'JavaScript', 'Firebase', 'Cloud Firestore', 'CSS'],
    image: 'images/projects/rfid-queue-placeholder.svg', placeholder: true,
  },
  {
    slug: 'enhanced-elms', title: 'Enhanced E-Learning Management System', category: 'Academic Research and System Development',
    description: 'An enhanced e-learning management system that incorporates Firebase, Cloud Firestore, and AI-based logic to support digital learning and academic management.',
    features: ['User profile management', 'Administrative settings', 'Learning management functionality', 'Firebase and Firestore integration', 'AI-based system logic', 'Alpha and beta testing'],
    technologies: ['Firebase', 'Cloud Firestore', 'AI-based logic'],
    image: 'images/projects/enhanced-elms-placeholder.svg', placeholder: true,
  },
]
