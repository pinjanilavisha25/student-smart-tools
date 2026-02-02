import {
  Calculator,
  Calendar,
  FileText,
  Clock,
  FileEdit,
  Type,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"

export interface Tool {
  id: string
  name: string
  description: string
  longDescription: string
  icon: LucideIcon
  href: string
  category: string
  popular: boolean
}

export const tools: Tool[] = [
  {
    id: "cgpa-calculator",
    name: "CGPA / GPA Calculator",
    description: "Calculate your cumulative GPA quickly and accurately with support for different grading systems.",
    longDescription: "Our CGPA Calculator helps you compute your Cumulative Grade Point Average with ease. Add multiple semesters, specify credit hours, and get instant results. Supports various grading scales including 4.0, 5.0, and 10.0 point systems.",
    icon: Calculator,
    href: "/tools/cgpa-calculator",
    category: "Academic",
    popular: true,
  },
  {
    id: "study-planner",
    name: "Study Planner Generator",
    description: "Create personalized study schedules based on your subjects, available time, and exam dates.",
    longDescription: "Generate a customized study plan that fits your schedule. Enter your subjects, difficulty levels, and available study hours to receive a balanced timetable that maximizes your learning efficiency.",
    icon: Calendar,
    href: "/tools/study-planner",
    category: "Productivity",
    popular: true,
  },
  {
    id: "resume-builder",
    name: "Resume Builder",
    description: "Build a professional student resume with our easy-to-use template. Download as PDF.",
    longDescription: "Create a stunning resume tailored for students and freshers. Fill in your details, choose from professional templates, and download your resume as a PDF ready to impress potential employers.",
    icon: FileText,
    href: "/tools/resume-builder",
    category: "Career",
    popular: true,
  },
  {
    id: "exam-countdown",
    name: "Exam Countdown Timer",
    description: "Set countdown timers for your exams and never miss an important date again.",
    longDescription: "Stay on track with our exam countdown timer. Add multiple exams with their dates and times, and watch the countdown tick away. Get motivated and manage your preparation time effectively.",
    icon: Clock,
    href: "/tools/exam-countdown",
    category: "Productivity",
    popular: true,
  },
  {
    id: "text-summarizer",
    name: "Text Summarizer",
    description: "Condense long articles, essays, or notes into concise summaries instantly.",
    longDescription: "Save time with our AI-powered text summarizer. Paste any text and get a concise summary highlighting the key points. Perfect for quickly reviewing lengthy materials before exams.",
    icon: FileEdit,
    href: "/tools/text-summarizer",
    category: "Writing",
    popular: true,
  },
  {
    id: "word-counter",
    name: "Word & Character Counter",
    description: "Count words, characters, sentences, and paragraphs in your text instantly.",
    longDescription: "Essential tool for assignments and essays. Get detailed statistics including word count, character count (with and without spaces), sentence count, paragraph count, and estimated reading time.",
    icon: Type,
    href: "/tools/word-counter",
    category: "Writing",
    popular: false,
  },
]

export const categories = ["All", "Academic", "Productivity", "Career", "Writing"]

export function getToolById(id: string): Tool | undefined {
  return tools.find((tool) => tool.id === id)
}

export function getToolsByCategory(category: string): Tool[] {
  if (category === "All") return tools
  return tools.filter((tool) => tool.category === category)
}

export function searchTools(query: string): Tool[] {
  const lowercaseQuery = query.toLowerCase()
  return tools.filter(
    (tool) =>
      tool.name.toLowerCase().includes(lowercaseQuery) ||
      tool.description.toLowerCase().includes(lowercaseQuery) ||
      tool.category.toLowerCase().includes(lowercaseQuery)
  )
}
