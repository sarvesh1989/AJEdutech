import { COURSES, getCourse } from '../data/courses'

export const QUESTIONS = [
  { id: 'who', title: 'Who are you?', hint: 'Aap kaun hain?', options: ['School Student', 'College Student', 'Graduate', 'Working Professional', 'Business Owner'] },
  { id: 'interest', title: 'What interests you most?', hint: 'Aapka interest kya hai?', options: ['AI & Technology', 'Programming', 'Web Designing', 'Digital Marketing', 'Computer Hardware'] },
  { id: 'level', title: 'Your current skill level?', hint: 'Current skill level?', options: ['Beginner', 'Basic Knowledge', 'Intermediate'] },
  { id: 'goal', title: 'What is your goal?', hint: 'Aapka goal kya hai?', options: ['Job', 'Freelancing', 'Business', 'Skill Development', 'Career Change'] },
  { id: 'mode', title: 'Preferred training mode?', hint: 'Training mode?', options: ['Classroom', 'Online', 'Weekend'] },
]

// Weighted scoring: each answer adds points to courses. Highest score wins; runner-up shown as alternative.
const W = {
  interest: {
    'AI & Technology': { 'artificial-intelligence': 10, 'programming-development': 3 },
    Programming: { 'programming-development': 10, 'artificial-intelligence': 3, 'web-designing': 2 },
    'Web Designing': { 'web-designing': 10, 'programming-development': 2, 'digital-marketing': 1 },
    'Digital Marketing': { 'digital-marketing': 10, 'social-media-marketing': 6 },
    'Computer Hardware': { 'laptop-repair': 10 },
  },
  who: {
    'School Student': { 'programming-development': 2, 'web-designing': 2, 'laptop-repair': 1 },
    'College Student': { 'artificial-intelligence': 2, 'programming-development': 2 },
    Graduate: { 'artificial-intelligence': 2, 'digital-marketing': 1 },
    'Working Professional': { 'artificial-intelligence': 2, 'digital-marketing': 1, 'laptop-repair': 1 },
    'Business Owner': { 'digital-marketing': 3, 'social-media-marketing': 3 },
  },
  level: {
    Beginner: { 'web-designing': 1, 'social-media-marketing': 1, 'laptop-repair': 1, 'programming-development': 1 },
    'Basic Knowledge': { 'artificial-intelligence': 1, 'digital-marketing': 1 },
    Intermediate: { 'artificial-intelligence': 2, 'programming-development': 1, 'laptop-repair': 1 },
  },
  goal: {
    Job: { 'artificial-intelligence': 2, 'programming-development': 2, 'digital-marketing': 1, 'laptop-repair': 1 },
    Freelancing: { 'web-designing': 3, 'social-media-marketing': 2, 'digital-marketing': 2 },
    Business: { 'digital-marketing': 3, 'social-media-marketing': 2, 'laptop-repair': 2 },
    'Skill Development': { 'artificial-intelligence': 1, 'programming-development': 1 },
    'Career Change': { 'artificial-intelligence': 2, 'digital-marketing': 1, 'web-designing': 1, 'laptop-repair': 1 },
  },
}

const GOAL_TEXT = {
  Job: 'prepare for a job in this field',
  Freelancing: 'start earning through freelance projects',
  Business: 'grow or start a business',
  'Skill Development': 'build strong practical skills',
  'Career Change': 'switch into a new career',
}

export function recommend(answers) {
  const scores = Object.fromEntries(COURSES.map((c) => [c.slug, 0]))
  for (const key of Object.keys(W)) {
    const map = W[key][answers[key]] || {}
    for (const [slug, pts] of Object.entries(map)) scores[slug] += pts
  }
  // Prefer courses that offer the chosen mode
  for (const c of COURSES) if (c.modes.includes(answers.mode)) scores[c.slug] += 1
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const course = getCourse(ranked[0][0])
  const alt = getCourse(ranked[1][0])

  const reasons = [
    `You're most interested in ${answers.interest}, and this program is built around exactly that.`,
    `As a ${answers.who.toLowerCase()} at ${answers.level.toLowerCase()} level, the curriculum ${answers.level === 'Intermediate' ? 'lets you move quickly into advanced modules and projects' : 'starts from fundamentals and builds up step by step'}.`,
    `Your goal is to ${GOAL_TEXT[answers.goal]} — the project-based approach gives you work you can show.`,
  ]
  const modeNote = course.modes.includes(answers.mode)
    ? `${answers.mode} batches are available for this course.`
    : `This course runs in ${course.modes.join(' / ')} mode — our counsellor can suggest the best batch for you.`
  return { course, alt, reasons, modeNote }
}
