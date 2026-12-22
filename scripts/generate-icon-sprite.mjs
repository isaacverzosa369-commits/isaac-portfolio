import { writeFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { FaFacebookF, FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { RiOpenaiFill, RiGrokAiFill } from 'react-icons/ri'
import { SiNextdotjs, SiCapacitor, SiNodedotjs, SiExpress, SiDiscorddotjs, SiPython, SiPostgresql, SiMysql, SiVercel, SiClaude, SiGooglegemini, SiDeepseek, SiGit, SiGithubactions, SiYoutube, SiTiktok, SiAndroidstudio, SiCodeigniter, SiComposer, SiCss, SiDart, SiFirebase, SiFlutter, SiHtml5, SiJavascript, SiPhp, SiQgis, SiReact, SiTailwindcss, SiTypescript, SiUbuntu, SiVirtualbox, SiXampp } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

const icons = {
  openai: RiOpenaiFill, grok: RiGrokAiFill,
  nextjs: SiNextdotjs,
  capacitor: SiCapacitor,
  nodejs: SiNodedotjs,
  express: SiExpress,
  discordjs: SiDiscorddotjs,
  python: SiPython,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  vercel: SiVercel,
  claude: SiClaude,
  gemini: SiGooglegemini,
  deepseek: SiDeepseek,
  git: SiGit,
  githubactions: SiGithubactions,
  youtube: SiYoutube,
  tiktok: SiTiktok,

  androidstudio: SiAndroidstudio, codeigniter: SiCodeigniter, composer: SiComposer,
  css: SiCss, dart: SiDart, firebase: SiFirebase, flutter: SiFlutter, html5: SiHtml5,
  javascript: SiJavascript, php: SiPhp, qgis: SiQgis, react: SiReact,
  tailwindcss: SiTailwindcss, typescript: SiTypescript, ubuntu: SiUbuntu,
  virtualbox: SiVirtualbox, vscode: VscVscode, xampp: SiXampp,
  facebook: FaFacebookF, github: FaGithub, linkedin: FaLinkedinIn,
}

const symbols = Object.entries(icons).map(([id, Icon]) => {
  const markup = renderToStaticMarkup(createElement(Icon))
  const viewBox = markup.match(/viewBox="([^"]+)"/)?.[1]
  if (!viewBox) throw new Error(`Missing view box for ${id}`)
  return `  <symbol id="${id}" viewBox="${viewBox}">${markup.slice(markup.indexOf('>') + 1, -6)}</symbol>`
})
writeFileSync(new URL('../public/images/brand-icons.svg', import.meta.url),
  `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor">\n${symbols.join('\n')}\n</svg>\n`)
