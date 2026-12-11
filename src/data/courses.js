// Single source of truth for all courses. Pages, cards, finder, forms and admin read from here.
// Courses run in different lengths (4 months, 6 months, 1 year).

const FEE_FAQ = { q: 'What are the batch timings and course lengths?', a: null }

export const COURSES = [
  {
    slug: 'artificial-intelligence',
    name: 'Advanced Diploma in Artificial Intelligence, Machine Learning & Generative AI',
    short: 'AI, ML & Generative AI',
    icon: 'BrainCircuit',
    accent: 'from-[#0B45A8] to-[#4F8BFF]',
    featured: true,
    duration: '12 Months',
    // What the course covers (shown on the course page).
    coverage: {
      12: 'Python, data science, ML, deep learning, computer vision, NLP, Generative AI, AI agents & deployment · 8 projects',
    },
    level: 'Beginner to Advanced',
    modes: ['Classroom', 'Online', 'Hybrid'],
    eligibility: '10+2 or equivalent; basic computer knowledge recommended',
    assessment: 'Practical assessments, capstone project and viva',
    whyThis: [
      'Structured learning path from programming fundamentals to modern AI applications',
      'Hands-on practice with widely used AI and data tools',
      'Mini-projects and a final capstone to demonstrate applied skills',
      'Portfolio, resume, and interview preparation',
    ],
    tagline: 'A 12-month professional program from Python fundamentals to deploying real AI applications.',
    description:
      'A comprehensive, beginner-to-advanced program introducing students to Python programming, data science, Machine Learning, Deep Learning, Computer Vision, Natural Language Processing, Generative AI, AI agents, and application deployment. The course combines conceptual learning with practical labs, assignments, and project work.',
    tags: ['Python', 'Machine Learning', 'Deep Learning', 'Generative AI'],
    skills: ['Write Python programs', 'Analyze datasets with NumPy & Pandas', 'Train and evaluate ML models', 'Develop introductory deep-learning, NLP & computer vision applications', 'Build LLM-based assistants and AI agents', 'Integrate AI into applications and deploy them', 'Responsible & ethical AI', 'Present a project portfolio'],
    tools: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'TensorFlow', 'PyTorch', 'OpenCV', 'Hugging Face', 'SQL', 'Streamlit', 'FastAPI', 'GitHub', 'LLM APIs'],
    modules: [
      { title: 'Months 1–2 · Programming, Mathematics & Data Science', topics: ['Computer fundamentals and introduction to AI', 'Python: variables, data types, control flow, functions, collections, files, exceptions and OOP', 'Probability, statistics and linear algebra', 'NumPy, Pandas, data cleaning, preprocessing, visualization and EDA'], project: 'Python student-management exercise and sales-data analysis' },
      { title: 'Month 3 · Machine Learning', topics: ['Supervised and unsupervised learning', 'Linear/logistic regression, decision trees, random forests, KNN, SVM and clustering', 'Feature engineering, model training/testing and evaluation', 'Optimization'], project: 'House-price prediction and customer segmentation' },
      { title: 'Month 4 · Advanced ML & Deep Learning', topics: ['Ensemble methods, hyperparameter tuning and model optimization', 'Neural networks, activation functions, backpropagation and regularization', 'TensorFlow/Keras or PyTorch', 'Introductory GPU training'], project: 'Neural-network prediction model' },
      { title: 'Month 5 · Computer Vision', topics: ['Image processing and OpenCV', 'CNN-based image classification', 'Object detection and segmentation fundamentals', 'Transfer learning and pretrained models'], project: 'Image classification or object-detection application' },
      { title: 'Month 6 · Natural Language Processing', topics: ['Text preprocessing, tokenization, stemming and lemmatization', 'Bag of Words, TF-IDF, text classification and sentiment analysis', 'Word embeddings, RNN/LSTM/GRU', 'Transformer fundamentals'], project: 'Sentiment-analysis system' },
      { title: 'Month 7 · Generative AI & LLMs', topics: ['Generative AI and large language model concepts', 'Prompt engineering and AI APIs', 'Text generation, summarization and translation', 'Embeddings, vector databases, RAG and fine-tuning fundamentals'], project: 'Chatbot and document Q&A assistant' },
      { title: 'Month 8 · AI Agents & Automation', topics: ['Agents, tool/function calling, planning and workflows', 'Introduction to LangChain and LangGraph', 'Business automation', 'Evaluation and safety'], project: 'AI assistant or workflow automation' },
      { title: 'Month 9 · AI Application Development & Deployment', topics: ['Streamlit, Flask/FastAPI, REST APIs and JSON', 'SQL and database fundamentals', 'Git and GitHub', 'Model integration, deployment, Docker and cloud fundamentals'], project: 'Deploy an AI-powered web application' },
      { title: 'Month 10 · Advanced Applications & Responsible AI', topics: ['Speech recognition and text-to-speech; multimodal AI fundamentals', 'Recommendation systems and reinforcement-learning introduction', 'Model evaluation and monitoring', 'AI ethics, fairness, privacy, security and responsible use'], project: 'Recommendation system or speech-enabled assistant' },
      { title: 'Months 11–12 · Capstone & Career Preparation', topics: ['Project planning, data preparation, model development, testing and optimization', 'Application integration, deployment and documentation', 'Final capstone presentation and viva', 'Portfolio/GitHub, resume, technical assessments and mock interviews'], project: 'Final capstone: end-to-end AI application' },
    ],
    projects: ['Student Performance Prediction', 'House Price Prediction', 'Customer Segmentation', 'Image Classification / Object Detection', 'Sentiment Analysis', 'AI Chatbot / Document Q&A', 'AI Personal Assistant', 'Final Capstone Project'],
    whoCanJoin: ['Students with 10+2 or equivalent', 'Graduates looking for a tech career', 'Working professionals moving into AI', 'Anyone with basic computer knowledge (recommended)'],
    careers: ['Junior AI Developer', 'Junior Machine Learning Engineer', 'Python Developer', 'Data Analyst', 'Junior Data Scientist', 'Generative AI Application Developer', 'Junior Computer Vision Developer'],
    faqs: [
      { q: 'Do I need coding experience to join?', a: 'No. The program starts with Python fundamentals. Eligibility is 10+2 or equivalent; basic computer knowledge is recommended.' },
      { q: 'Is the program practical or theory-heavy?', a: 'It combines conceptual learning with practical labs, assignments and project work, and finishes with a capstone project and viva.' },
      { q: 'Will I get a certificate?', a: 'Yes, students receive an AJ Edutech certificate on completing the program. Assessment is through practical assessments, the capstone project and a viva.' },
      FEE_FAQ,
      { q: 'Is placement guaranteed?', a: 'No. Career readiness depends on individual performance and employer requirements, and no placement guarantee is implied. We do help with portfolio, resume and interview preparation.' },
    ],
  },
  {
    slug: 'programming-development',
    name: 'Programming & Development',
    short: 'Programming & Development',
    icon: 'Code2',
    accent: 'from-[#0B45A8] to-[#22C3EE]',
    duration: '4 Months – 1 Year',
    // What each course length covers (shown on packages and the course page).
    coverage: {
      4: 'C and C++ with object-oriented programming · 2 projects',
      6: 'C, C++ (advanced) & Python programming · 4 projects',
      12: 'C, C++, Python, Django web apps & REST APIs · 5 projects',
    },
    level: 'Beginner to Advanced',
    modes: ['Online', 'Offline', 'Weekend'],
    tagline: 'C, C++, Python, Django and APIs — learn to think like a developer.',
    description:
      'Build strong programming fundamentals with C and C++, move to advanced C++ and Python, then build real web back-ends with Django and REST APIs. Learn problem-solving, clean code and how real software is structured.',
    tags: ['C', 'C++', 'Python', 'Django', 'APIs'],
    skills: ['Programming logic & problem solving', 'Data structures basics', 'Object-oriented programming', 'Advanced C++ (STL, templates)', 'Python scripting & automation', 'Django web development', 'REST API design', 'Databases & SQL basics'],
    tools: ['VS Code', 'GCC / G++', 'Python', 'Django', 'Django REST Framework', 'PostgreSQL / SQLite', 'Postman', 'Git & GitHub'],
    modules: [
      { title: 'Programming in C', topics: ['Variables, operators & control flow', 'Functions & recursion', 'Arrays, strings & pointers', 'Structures & file handling'], project: 'Student Record Management (console)' },
      { title: 'C++ & Object-Oriented Programming', topics: ['Classes & objects', 'Inheritance & polymorphism', 'Constructors & operator overloading', 'Exception handling'], project: 'Library Management System' },
      { title: 'Advanced C++', topics: ['Templates', 'STL containers & algorithms', 'Smart pointers & memory', 'Problem-solving practice'], project: 'Inventory Tracker with STL' },
      { title: 'Python Programming', topics: ['Python syntax & data types', 'Functions & modules', 'OOP in Python', 'File handling & automation'], project: 'Automation Scripts Toolkit' },
      { title: 'Web Development with Django', topics: ['MVT architecture', 'Models & ORM', 'Templates & forms', 'Authentication'], project: 'Blog / Portfolio Web App' },
      { title: 'API Development', topics: ['REST principles', 'Django REST Framework', 'Auth & permissions', 'Testing with Postman'], project: 'REST API for a To-Do / Notes App' },
    ],
    projects: ['Student Record System', 'Library Management System', 'Automation Scripts', 'Django Web App', 'REST API Service'],
    whoCanJoin: ['School students starting coding', 'BCA / B.Tech / B.Sc students', 'Graduates preparing for developer roles', 'Anyone switching to a software career'],
    careers: ['Junior Software Developer', 'Python Developer', 'Backend / Django Developer', 'API Developer', 'Freelance developer'],
    faqs: [
      { q: 'Can I join only the Python or C++ part?', a: 'Yes. Speak to our counsellor — module-wise enrolment can be arranged depending on the batch.' },
      { q: 'Is this useful for college exams?', a: 'Yes. C, C++ and Python fundamentals covered here map closely to most university syllabi.' },
      FEE_FAQ,
    ],
  },
  {
    slug: 'web-designing',
    name: 'Web Designing',
    short: 'Web Designing',
    icon: 'LayoutTemplate',
    accent: 'from-[#7C3AED] to-[#0B45A8]',
    duration: '4 Months – 1 Year',
    // What each course length covers (shown on packages and the course page).
    coverage: {
      4: 'HTML, CSS & responsive layouts · 2 websites',
      6: '+ JavaScript, UI design & live portfolio website · 4 projects',
      12: 'Complete course + modern frameworks & real client-style sites',
    },
    level: 'Beginner friendly',
    modes: ['Online', 'Offline', 'Weekend'],
    tagline: 'Design and build modern, responsive websites from scratch.',
    description:
      'Learn to design and build beautiful, responsive websites. Start with HTML and CSS, add interactivity with JavaScript, use modern frameworks and finish by publishing real websites online.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Responsive'],
    skills: ['HTML5 page structure', 'CSS3 layouts — Flexbox & Grid', 'Responsive / mobile-first design', 'JavaScript & DOM', 'UI design basics', 'Website hosting & domains'],
    tools: ['VS Code', 'HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS / Bootstrap', 'Figma', 'Git & GitHub'],
    modules: [
      { title: 'HTML Foundations', topics: ['Semantic HTML', 'Forms & media', 'Accessibility basics'], project: 'Personal profile page' },
      { title: 'CSS & Layouts', topics: ['Box model & typography', 'Flexbox & Grid', 'Animations & transitions'], project: 'Landing page clone-style practice' },
      { title: 'Responsive Design', topics: ['Media queries', 'Mobile-first approach', 'CSS frameworks'], project: 'Responsive business website' },
      { title: 'JavaScript Essentials', topics: ['Variables, functions & events', 'DOM manipulation', 'Fetching data'], project: 'Interactive quiz / calculator' },
      { title: 'UI Design & Publishing', topics: ['Figma basics', 'Colour & layout principles', 'Hosting & domains'], project: 'Portfolio website — live online' },
    ],
    projects: ['Business Website', 'Portfolio Website', 'Landing Page', 'Interactive JS App'],
    whoCanJoin: ['Students interested in design + tech', 'Freelancers and small business owners', 'Graduates looking for web roles', 'Anyone who wants to build their own website'],
    careers: ['Web Designer', 'Front-end Developer (junior)', 'UI Designer', 'Freelance website builder'],
    faqs: [
      { q: 'Do I need design or coding experience?', a: 'No. The course starts from absolute basics.' },
      { q: 'Will I publish a real website?', a: 'Yes, you will publish your own portfolio website online by the end of the course.' },
      FEE_FAQ,
    ],
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    short: 'Digital Marketing',
    icon: 'TrendingUp',
    accent: 'from-[#F59E0B] to-[#EF4444]',
    duration: '4 Months – 1 Year',
    // What each course length covers (shown on packages and the course page).
    coverage: {
      4: 'Marketing fundamentals, website & SEO · SEO audit project',
      6: '+ Google/Meta ads, content, email & analytics · 4 projects',
      12: 'Complete course + live campaigns & agency-style client work',
    },
    level: 'Beginner friendly',
    modes: ['Online', 'Offline', 'Weekend'],
    tagline: 'SEO, ads, content and analytics — grow any business online.',
    description:
      'A practical digital marketing course covering SEO, Google Ads, social media, content, email marketing and analytics. Work on live campaigns and learn to measure and improve results.',
    tags: ['SEO', 'Google Ads', 'Analytics', 'Content'],
    skills: ['Search Engine Optimisation', 'Google Ads & PPC', 'Social media strategy', 'Content & copywriting', 'Email marketing', 'Web analytics & reporting'],
    tools: ['Google Search Console', 'Google Analytics', 'Google Ads', 'Meta Business Suite', 'Canva', 'WordPress', 'ChatGPT / AI tools'],
    modules: [
      { title: 'Digital Marketing Fundamentals', topics: ['Marketing funnel', 'Buyer personas', 'Channels overview'], project: 'Marketing plan for a local business' },
      { title: 'Website & SEO', topics: ['Keyword research', 'On-page & technical SEO', 'Link building & local SEO'], project: 'SEO audit of a real website' },
      { title: 'Paid Advertising', topics: ['Google Ads search & display', 'Meta Ads', 'Budgets & bidding'], project: 'Campaign setup & ad copy' },
      { title: 'Content & Email', topics: ['Content strategy', 'Copywriting', 'Email automation'], project: 'Content calendar & email sequence' },
      { title: 'Analytics & Reporting', topics: ['Google Analytics', 'Conversion tracking', 'Dashboards & reports'], project: 'Marketing analytics dashboard' },
    ],
    projects: ['SEO Audit Report', 'Ad Campaign Plan', 'Content Calendar', 'Analytics Dashboard'],
    whoCanJoin: ['Students & graduates', 'Business owners & shopkeepers', 'Freelancers', 'Working professionals in sales / marketing'],
    careers: ['Digital Marketing Executive', 'SEO Executive', 'PPC / Ads Specialist', 'Content Marketer', 'Freelance marketer'],
    faqs: [
      { q: 'Is this useful for my own business?', a: 'Yes. Business owners learn to run their own SEO, ads and social media without depending on an agency.' },
      { q: 'Will I work on real campaigns?', a: 'You will plan and set up campaigns and audits on real websites as part of the projects.' },
      FEE_FAQ,
    ],
  },
  {
    slug: 'social-media-marketing',
    name: 'Social Media Marketing',
    short: 'Social Media Marketing',
    icon: 'Megaphone',
    accent: 'from-[#EC4899] to-[#8B5CF6]',
    duration: '4 Months – 1 Year',
    // What each course length covers (shown on packages and the course page).
    coverage: {
      4: 'Social strategy, content creation, reels & Canva · 30-day calendar',
      6: '+ Paid social ads, growth & analytics · 4 projects',
      12: 'Complete course + influencer collabs & real brand portfolio',
    },
    level: 'Beginner friendly',
    modes: ['Online', 'Offline', 'Weekend'],
    tagline: 'Build brands and communities on Instagram, YouTube, Facebook & LinkedIn.',
    description:
      'Learn to plan, create and grow on social media. Cover content creation, reels and short video, paid social ads, influencer collaboration and analytics for Instagram, Facebook, YouTube and LinkedIn.',
    tags: ['Instagram', 'Reels', 'Meta Ads', 'Branding'],
    skills: ['Social media strategy', 'Content & reel creation', 'Graphic design with Canva', 'Meta & Instagram ads', 'Community management', 'Social analytics'],
    tools: ['Meta Business Suite', 'Instagram', 'YouTube Studio', 'LinkedIn', 'Canva', 'CapCut', 'AI content tools'],
    modules: [
      { title: 'Social Media Strategy', topics: ['Platform selection', 'Audience & brand voice', 'Content pillars'], project: 'Brand social strategy' },
      { title: 'Content Creation', topics: ['Design with Canva', 'Reels & short video editing', 'Captions & hashtags'], project: '30-day content calendar' },
      { title: 'Paid Social Ads', topics: ['Meta Ads Manager', 'Targeting & audiences', 'Creative testing'], project: 'Ad campaign setup' },
      { title: 'Growth & Analytics', topics: ['Insights & metrics', 'Influencer collaboration', 'Reporting'], project: 'Monthly performance report' },
    ],
    projects: ['Brand Strategy', 'Content Calendar', 'Reels Portfolio', 'Ad Campaign'],
    whoCanJoin: ['Students and aspiring creators', 'Business owners', 'Freelancers', 'Anyone who wants to manage brand pages'],
    careers: ['Social Media Executive', 'Content Creator', 'Social Media Manager', 'Freelance social media handler'],
    faqs: [
      { q: 'Do I need an expensive camera?', a: 'No. A smartphone is enough for creating reels and short-form content.' },
      FEE_FAQ,
    ],
  },
  {
    slug: 'laptop-repair',
    name: 'Advanced Laptop Repair & Chip-Level Course',
    short: 'Laptop & Chip-Level Repair',
    icon: 'Wrench',
    accent: 'from-[#10B981] to-[#0B45A8]',
    duration: '4 Months – 1 Year',
    // What each course length covers (shown on packages and the course page).
    coverage: {
      4: 'Electronics, laptop architecture, part replacement & software servicing',
      6: '+ Schematics, power sequence, short finding, soldering & IC replacement',
      12: 'Full chip-level: BIOS programming, display, liquid damage, MacBook & service-centre business',
    },
    // Hardware course: priced on its own and not part of the all-courses package.
    inPackage: false,
    level: 'Beginner to Advanced',
    modes: ['Online', 'Offline', 'Weekend'],
    tagline: 'From basic electronics to advanced chip-level motherboard repair, BIOS programming and IC replacement, all on real laptops.',
    description:
      'A complete, job-ready laptop repair program that goes all the way to advanced chip-level work. Start with electronics and laptop architecture, master part replacement and software servicing, then move deep into motherboards: reading schematics and boardview, power sequence, short finding, IC and MOSFET replacement, BIOS programming, display and charging circuits, and liquid-damage recovery. Every module is practised on real faulty boards in our lab, and the course finishes with the skills to run your own service centre.',
    tags: ['Chip-level', 'Motherboard', 'BIOS Programming', 'Soldering & Rework', 'Hardware', 'Software'],
    skills: [
      'Electronics & SMD component identification',
      'Laptop block diagram & power rails',
      'Safe assembly, disassembly & part replacement',
      'OS installation, drivers & data recovery',
      'Reading schematics & boardview',
      'Power sequence & no-power diagnosis',
      'Charging IC, battery & DC-in circuit repair',
      'Short finding: voltage injection & thermal methods',
      'Soldering, hot-air rework & IC replacement',
      'BIOS / SPI flash programming',
      'Display, backlight, GPU & port faults',
      'Liquid-damage & MacBook board repair basics',
      'Customer handling, estimates & running a service centre',
    ],
    tools: [
      'Digital multimeter',
      'DC power supply (with current reading)',
      'Soldering station',
      'Hot-air rework station',
      'BGA / preheater station (demo)',
      'Microscope / magnifier',
      'Thermal camera & freeze spray',
      'SPI programmer (CH341A / RT809)',
      'Schematics & boardview software',
      'Ultrasonic cleaner',
      'Screwdriver & ESD kit',
      'Bootable USB & diagnostic software',
    ],
    modules: [
      { title: 'Electronics & Component Fundamentals', topics: ['Voltage, current, resistance & Ohm\'s law', 'Resistors, capacitors, inductors, diodes, transistors & MOSFETs', 'SMD packages & component codes', 'Multimeter use & ESD safety'], project: 'Component testing lab' },
      { title: 'Laptop Architecture & Block Diagram', topics: ['CPU, PCH, RAM, GPU & storage', 'Always-on, standby & main power rails', 'Intel vs AMD platforms', 'Motherboard section identification'], project: 'Map every section of a real motherboard' },
      { title: 'Assembly, Disassembly & Part Replacement', topics: ['Opening laptops safely', 'Screen, keyboard, battery, hinge & DC-jack replacement', 'RAM, SSD & NVMe upgrades', 'Fan service, cleaning & thermal paste'], project: 'Full strip-down & rebuild' },
      { title: 'BIOS, OS & Software Servicing', topics: ['BIOS / UEFI settings', 'Windows & Linux installation, drivers & activation', 'Bootable USB & partitioning', 'Virus removal, backup & data recovery basics'], project: 'Clean OS install & data recovery' },
      { title: 'Schematics, Boardview & Datasheets', topics: ['Reading schematic pages & signal names', 'Using boardview software', 'Finding test points', 'Reading IC datasheets'], project: 'Trace a power rail from schematic to board' },
      { title: 'Power Section & Power Sequence', topics: ['DC-in, adapter detection & charging IC', 'Battery circuit & protection', '3V / 5V standby & PWM controllers', 'EC / KBC, power button & sequence signals'], project: 'Diagnose a dead / no-power board' },
      { title: 'Advanced Fault Diagnosis & Short Finding', topics: ['Current-draw analysis with a DC power supply', 'Diode-mode readings', 'Voltage injection, thermal camera & freeze spray', 'Debug / POST cards'], project: 'Find & fix shorts on 3 boards' },
      { title: 'Soldering, Rework & IC Replacement', topics: ['Soldering iron & hot-air techniques', 'Removing & replacing MOSFETs and SMD parts', 'QFN / SOIC IC replacement', 'Jumper wires, trace repair & BGA / reballing introduction'], project: 'Replace a charging IC & MOSFET' },
      { title: 'BIOS Programming & Firmware', topics: ['SPI flash chips', 'Reading & writing BIOS with a programmer', 'Clean dumps & ME region basics', 'EC firmware & BIOS corruption faults'], project: 'Reprogram a corrupted BIOS chip' },
      { title: 'Display, Graphics & Port Faults', topics: ['No display & backlight circuits', 'eDP / LVDS display path', 'GPU & RAM-related faults', 'USB, HDMI, Type-C PD, audio & Wi-Fi faults'], project: 'Repair a no-display / backlight fault' },
      { title: 'Liquid Damage & MacBook Boards', topics: ['Corrosion assessment & ultrasonic cleaning', 'Liquid-damage repair workflow', 'MacBook board sections & Type-C charging', 'Common MacBook faults'], project: 'Recover a liquid-damaged board' },
      { title: 'Service Centre & Business Practice', topics: ['Customer handling & fault reporting', 'Job cards, estimates & warranty', 'Sourcing spare parts & pricing', 'Setting up your own repair shop'], project: 'Run a mock service desk' },
    ],
    projects: ['Component Testing Lab', 'Motherboard Section Mapping', 'Full Strip-down & Rebuild', 'OS Install & Data Recovery', 'No-Power Board Diagnosis', 'Short Finding on Real Boards', 'Charging IC & MOSFET Replacement', 'BIOS Chip Reprogramming', 'Backlight / No-Display Repair', 'Liquid-Damage Recovery', 'Mock Service Desk'],
    whoCanJoin: ['10th / 12th pass students', 'ITI / diploma / B.Tech students', 'Working technicians who want chip-level skills', 'Mobile / computer shop owners adding laptop service', 'Anyone who wants to start a repair business', 'IT support aspirants'],
    careers: ['Chip-level Laptop Repair Technician', 'Motherboard Repair Engineer', 'Service Centre Engineer', 'Laptop / Computer Technician', 'IT Support Executive', 'Field Service Engineer', 'Own repair shop / service centre'],
    faqs: [
      { q: 'Is this course practical?', a: 'Yes. Most of the course is hands-on work on real laptops and faulty motherboards in our lab.' },
      { q: 'Do I need any technical background?', a: 'No. The course starts from electronics basics, so 10th / 12th pass students and complete beginners can join and progress to advanced chip-level work.' },
      { q: 'How deep does the chip-level training go?', a: 'Fully advanced: schematics and boardview, power sequence, short finding, IC and MOSFET replacement, BIOS programming, display and charging circuits, and liquid-damage repair.' },
      { q: 'I am already a technician. Can I join only the chip-level part?', a: 'Yes. Experienced technicians can be placed directly into the advanced modules after a short skills check. Speak to our counsellor.' },
      { q: 'Do I need to bring my own laptop or tools?', a: 'No. Lab machines, faulty boards and all tools are provided during class. Our counsellor can guide you if you want to buy your own toolkit later.' },
      { q: 'Are MacBooks covered?', a: 'Yes. The course includes an introduction to MacBook board sections, Type-C charging and common MacBook faults.' },
      { q: 'Will I get a certificate?', a: 'Yes, students receive an AJ Edutech course certificate on completing the course and its practical work.' },
      { q: 'Can I start my own repair business after this?', a: 'Yes. The course covers the technical skills plus service-centre practice: estimates, sourcing parts, pricing and setting up a shop.' },
      FEE_FAQ,
    ],
  },
]

export const LENGTH_LABEL = { 4: '4 Months', 6: '6 Months', 12: '1 Year' }
export const PACKAGE_COURSES = COURSES.filter((c) => c.inPackage !== false)
export const SEPARATE_COURSES = COURSES.filter((c) => c.inPackage === false)

// Fill each course's batch FAQ (no fee details are published on the site).
for (const c of COURSES) {
  c.faqs = c.faqs.map((f) =>
    f === FEE_FAQ
      ? {
          q: 'What are the batch timings and course lengths?',
          a: 'Each course runs as a 4-month, 6-month or 1-year program, online or offline. Batch timings are shared by our counsellor — contact us or message us on WhatsApp.',
        }
      : f,
  )
}

export const getCourse = (slug) => COURSES.find((c) => c.slug === slug)
export const courseDuration = (c) => c.duration || 'Flexible batches'
