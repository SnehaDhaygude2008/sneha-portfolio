import {
  BarChart3,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  Sparkles,
} from 'lucide-react'
import { FaJava } from 'react-icons/fa'
import {
  SiC,
  SiCplusplus,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'

export const skillCategories = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    icon: Code2,
    tone: 'lavender',
    skills: [
      { name: 'Python', icon: SiPython },
      { name: 'Java', icon: FaJava },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'C', icon: SiC },
      { name: 'C++', icon: SiCplusplus },
    ],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    icon: Globe,
    tone: 'pink',
    skills: [
      { name: 'HTML', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss },
      { name: 'React.js', icon: SiReact },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
    ],
  },
  {
    id: 'database-tools',
    title: 'Database & Tools',
    icon: Database,
    tone: 'lavender',
    skills: [
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'VS Code', icon: VscVscode },
    ],
  },
  {
    id: 'ai-data-science',
    title: 'AI & Data Science',
    icon: BrainCircuit,
    tone: 'pink',
    skills: [
      { name: 'Machine Learning', icon: Cpu },
      { name: 'Data Science', icon: BarChart3 },
      { name: 'AI Fundamentals', icon: Sparkles },
    ],
  },
]
