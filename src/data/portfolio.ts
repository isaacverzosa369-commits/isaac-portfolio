export const asset = (path: string) => import.meta.env.BASE_URL + path
export const sections = ['Home', 'Projects', 'About', 'Skills', 'Contact']

interface Portrait {
  path: string
  alt: string
  placeholder: boolean
  crop?: { viewBox: string; outline: string }
}

export const portfolio = {
  name: 'Wilfred Isaac C. Verzosa',
  signature: 'Wilfred Isaac Verzosa',
  monogram: 'WI',
  year: 2026,
  location: 'Samar, Philippines',
  title: 'IT Student / Aspiring Software Developer',
  masthead: 'IT Student / Software Developer',
  tagline: 'I design, develop, and build digital experiences.',
  intro: 'Fourth-year BS Information Technology student passionate about software development, web technologies, and mobile applications.',
  biography: [
    "Hi, I'm Wilfred Isaac C. Verzosa, a fourth-year Bachelor of Science in Information Technology student at Samar State University.",
    "I'm passionate about software development, web technologies, mobile application development, and creating practical digital solutions. I enjoy turning ideas into functional applications while exploring the creative side of technology.",
    'Throughout my academic journey, I have worked on mobile applications, web-based systems, database integrations, and research projects that have strengthened my problem-solving and development skills.',
    "I'm continuously learning new technologies and improving my abilities as a developer, with the goal of building meaningful, efficient, and user-friendly digital experiences.",
  ],
  education: {
    degree: 'Bachelor of Science in Information Technology',
    university: 'Samar State University',
    status: 'Fourth-year student',
  },
  experience: {
    role: 'IT Intern / Student Trainee',
    office: 'City Economic Enterprise and Public Utility Office (CEEPUO)',
    responsibilities: [
      'Assisted with office operations and administrative processes.',
      'Encoded incoming and outgoing memorandum documents.',
      'Organized and maintained office records.',
      'Assisted with document management and routing.',
      'Provided front-desk assistance and accommodated client concerns.',
      'Supported daily office activities.',
    ],
  },
  interests: ['Web development', 'Mobile application development', 'Software engineering', 'UI/UX design', 'Database management', 'Information technology'],
  previewSkills: ['React', 'Flutter', 'Dart', 'Firebase', 'JavaScript', 'Tailwind CSS'],
  portraits: {
    illustrated: { path: 'images/portraits/wilfred-illustration.webp', alt: 'Black ink illustration of Wilfred Isaac Verzosa', placeholder: false },
    fullBody: { path: 'images/portraits/wilfred-portrait.webp', alt: 'Wilfred Isaac Verzosa in a dark suit with his arms folded', placeholder: false },
    cutout: {
      path: 'images/portraits/wilfred-portrait.webp',
      alt: 'Cutout portrait of Wilfred Isaac Verzosa',
      placeholder: false,
      crop: {
        viewBox: '175 101 677 866',
        outline: 'M194 967 L199 861 Q191 841 218 805 L236 760 Q239 722 255 691 Q246 654 271 621 Q288 569 348 554 L427 531 L451 492 L462 480 L453 433 Q427 413 420 375 Q407 377 406 348 L399 308 L400 278 Q386 252 397 216 L418 177 Q435 134 473 130 L506 134 Q535 112 567 128 Q601 133 625 162 L641 184 Q658 204 660 245 L655 299 Q663 326 648 356 Q637 376 619 373 Q613 400 603 417 L608 457 L628 459 Q647 485 664 511 L738 542 Q797 556 824 608 Q844 638 824 708 L795 821 Q773 889 729 967 Z',
      },
    },
  } as Record<'illustrated' | 'fullBody' | 'cutout', Portrait>,
  signatureImage: '' as string,
  cv: { path: 'resume/cv-placeholder.pdf', placeholder: true },
  contact: [
    { label: 'Email', href: 'mailto:isaacverzosa369@gmail.com' },
    { label: 'GitHub', href: 'https://github.com/isaacverzosa369-commits' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/wilfred-isaac-verzosa-644437298/' },
    { label: 'Facebook', href: '' },
  ],
}
