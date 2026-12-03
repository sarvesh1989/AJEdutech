// Add only genuine student testimonials here, with the student's permission to use their name and photo.
// While this list is empty, the Home page shows a "share your experience" invitation instead.
//
// How to add one:
//   1. Put the student's photo in  public/testimonials/  (square JPG, about 400×400), e.g. public/testimonials/rahul.jpg
//   2. Add an entry below:
//      {
//        name: 'Rahul Sharma',
//        course: 'laptop-repair',          // course slug from src/data/courses.js
//        quote: 'What the student said…',
//        photo: '/testimonials/rahul.jpg', // optional: initials are shown if missing
//        detail: '2025 batch · Mohali',    // optional: batch, city or current job
//        rating: 5,                        // optional: 1–5 stars
//      },
export const TESTIMONIALS = []

// DESIGN PREVIEW ONLY — invented examples so the layout can be seen while developing.
// Shown only in `yarn dev` / `npm run dev`, each marked "Sample", and removed from the
// live website build. Do not move them into TESTIMONIALS.
export const SAMPLE_TESTIMONIALS = !import.meta.env.DEV ? [] : [
  { name: 'Gurpreet Singh', course: 'laptop-repair', detail: 'Sample · Mohali', rating: 5, quote: 'Chip-level practice on real dead boards gave me the confidence to start repairing laptops on my own.' },
  { name: 'Simran Kaur', course: 'digital-marketing', detail: 'Sample · Panchkula', rating: 5, quote: 'I ran real Google and Meta ad campaigns during the course and now manage social media for two local shops.' },
  { name: 'Rohit Sharma', course: 'artificial-intelligence', detail: 'Sample · Zirakpur', rating: 5, quote: 'The projects were practical. I built and deployed my own AI app, which I now show in interviews.' },
  { name: 'Harmanpreet Kaur', course: 'web-designing', detail: 'Sample · Kharar', rating: 5, quote: 'I started with zero coding knowledge and finished with my own portfolio website live online.' },
  { name: 'Ankit Verma', course: 'programming-development', detail: 'Sample · Chandigarh', rating: 5, quote: 'C++ and Python were explained step by step. Building a Django app made everything click for me.' },
  { name: 'Manpreet Singh', course: 'laptop-repair', detail: 'Sample · Ropar', rating: 5, quote: 'Learning BIOS programming and IC replacement helped me add laptop service to my mobile repair shop.' },
  { name: 'Neha Thakur', course: 'social-media-marketing', detail: 'Sample · Baddi', rating: 4, quote: 'Reels editing and Canva design sessions were very practical. I now handle Instagram for a local boutique.' },
  { name: 'Jaspreet Gill', course: 'digital-marketing', detail: 'Sample · Dera Bassi', rating: 5, quote: 'The SEO module was excellent. My family business now shows up on Google for local searches.' },
  { name: 'Aman Rana', course: 'artificial-intelligence', detail: 'Sample · Panchkula', rating: 5, quote: 'Mentors were always available. The capstone project was the best part of the course.' },
  { name: 'Priya Saini', course: 'web-designing', detail: 'Sample · Mohali', rating: 5, quote: 'Small batches meant personal attention. I now take freelance website projects on weekends.' },
]
