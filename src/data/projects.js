// Projects students learn to build during the courses (learning projects, not client work).
export const PROJECT_FILTERS = ['All', 'AI', 'Programming', 'Web Development', 'Digital Marketing']

export const PROJECTS = [
  { id: 'chatbot', title: 'AI Chatbot', category: 'AI', visual: 'chat', course: 'artificial-intelligence', description: 'A conversational assistant that answers questions using a large language model and custom prompts.', tech: ['Python', 'LLM API', 'Prompt Engineering'] },
  { id: 'ml-prediction', title: 'ML Prediction Model', category: 'AI', visual: 'scatter', course: 'artificial-intelligence', description: 'Predicts loan default risk from applicant data using classical machine learning.', tech: ['Scikit-learn', 'Pandas', 'Matplotlib'] },
  { id: 'digit', title: 'Handwritten Digit Recognition', category: 'AI', visual: 'grid', course: 'artificial-intelligence', description: 'A neural network trained to recognise handwritten digits with high accuracy.', tech: ['Keras', 'TensorFlow', 'NumPy'] },
  { id: 'image-api', title: 'Image Classifier API', category: 'AI', visual: 'api', course: 'artificial-intelligence', description: 'A trained image model deployed as a production REST API.', tech: ['FastAPI', 'Keras', 'Docker'] },
  { id: 'ai-automation', title: 'AI Automation Workflow', category: 'AI', visual: 'flow', course: 'artificial-intelligence', description: 'Automates repetitive content tasks by chaining AI calls with Python scripts.', tech: ['Python', 'AI APIs', 'Automation'] },
  { id: 'rest-api', title: 'REST API Service', category: 'Programming', visual: 'api', course: 'programming-development', description: 'A secure notes / to-do back-end with authentication and full CRUD endpoints.', tech: ['Django', 'DRF', 'PostgreSQL'] },
  { id: 'library', title: 'Library Management System', category: 'Programming', visual: 'terminal', course: 'programming-development', description: 'An object-oriented C++ application to manage books, members and issues.', tech: ['C++', 'OOP', 'File I/O'] },
  { id: 'business-site', title: 'Business Website', category: 'Web Development', visual: 'browser', course: 'web-designing', description: 'A fully responsive, multi-section website for a local business.', tech: ['HTML', 'CSS', 'JavaScript'] },
  { id: 'portfolio', title: 'Portfolio Website', category: 'Web Development', visual: 'portfolio', course: 'web-designing', description: 'A personal portfolio published live to showcase projects and skills.', tech: ['HTML', 'Tailwind', 'Git'] },
  { id: 'dashboard', title: 'Marketing Analytics Dashboard', category: 'Digital Marketing', visual: 'bars', course: 'digital-marketing', description: 'Tracks traffic, conversions and campaign performance in one report.', tech: ['Google Analytics', 'Looker Studio'] },
  { id: 'seo-audit', title: 'SEO Audit Report', category: 'Digital Marketing', visual: 'seo', course: 'digital-marketing', description: 'A complete on-page and technical SEO audit with an action plan.', tech: ['Search Console', 'SEO Tools'] },
]
