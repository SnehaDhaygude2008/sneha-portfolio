import { BookOpen, GraduationCap, School } from 'lucide-react'

export const educationTimeline = [
  {
    id: 'primary',
    number: '01',
    level: 'Primary Education',
    institution: 'ZPP School Korakevasti No. 2',
    duration: '2014 – 2018',
    icon: BookOpen,
    tone: 'lavender',
  },
  {
    id: 'secondary',
    number: '02',
    level: 'Secondary Education',
    institution: "Rayat Shikshan Sanstha's Yashwant Vidyalaya Bhose (K)",
    duration: '2018 – 2024',
    icon: School,
    tone: 'pink',
    achievement: {
      exam: 'SSC Examination – 2024',
      percentage: '97.60%',
    },
  },
  {
    id: 'higher',
    number: '03',
    level: 'Higher Education',
    institution: 'Government Polytechnic Pune',
    course: 'Diploma in Computer Engineering',
    duration: '2024 – Present',
    status: 'Third Year · Sixth Semester',
    icon: GraduationCap,
    tone: 'lavender',
  },
]

export const semesterResults = [
  {
    semester: 'Semester I',
    value: '90.70%',
    status: 'Completed',
  },
  {
    semester: 'Semester II',
    value: '92.00%',
    status: 'Completed',
  },
  {
    semester: 'Semester III',
    value: '95.43%',
    status: 'Completed',
  },
  {
    semester: 'Semester IV',
    value: '97.44%',
    status: 'Completed',
    highest: true,
  },
  {
    semester: 'Semester V',
    value: 'Result Awaited',
    status: 'Pending',
  },
  {
    semester: 'Semester VI',
    value: 'Currently Learning',
    status: 'In Progress',
  },
]

export const academicGrowthData = [
  {
    stage: 'SSC (2024)',
    shortLabel: 'SSC',
    percentage: 97.6,
    highest: true,
  },
  {
    stage: 'Semester I',
    shortLabel: 'Sem I',
    percentage: 90.7,
  },
  {
    stage: 'Semester II',
    shortLabel: 'Sem II',
    percentage: 92.0,
  },
  {
    stage: 'Semester III',
    shortLabel: 'Sem III',
    percentage: 95.43,
  },
  {
    stage: 'Semester IV',
    shortLabel: 'Sem IV',
    percentage: 97.44,
  },
]
