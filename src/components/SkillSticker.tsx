import { Code } from 'lucide-react'
import { BrandIcon } from './BrandIcon'

const icons: Record<string, string> = {
  HTML5: 'html5', CSS3: 'css', JavaScript: 'javascript', React: 'react',
  'Tailwind CSS': 'tailwindcss', Flutter: 'flutter', Dart: 'dart', Firebase: 'firebase',
  'Firebase Authentication': 'firebase', 'Cloud Firestore': 'firebase', PHP: 'php',
  'CodeIgniter 4': 'codeigniter', 'Visual Studio Code': 'vscode', 'Android Studio': 'androidstudio',
  XAMPP: 'xampp', Composer: 'composer', 'Firebase CLI': 'firebase', VirtualBox: 'virtualbox',
  Ubuntu: 'ubuntu', QGIS: 'qgis', TypeScript: 'typescript',
}

export function SkillSticker({ skill }: { skill: string }) {
  const icon = icons[skill]
  return <span className="skill-sticker" data-brand={icon}>
    {icon ? <BrandIcon name={icon} size={19} /> : <Code size={19} aria-hidden="true" />}
    <span>{skill}</span>
  </span>
}
