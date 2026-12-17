import fs from 'node:fs'
import path from 'node:path'
import PDFDocument from 'pdfkit'

/**
 * Generates an ATS-friendly, single-page PDF resume for E. Haripriya
 * at public/assets/E_Haripriya_Resume.pdf.
 *
 * Edit the `RESUME_DATA` object below to replace placeholders with your
 * finalized email, phone number, study duration, CGPA, company, and certificate details,
 * then re-run: `npm run generate:resume`
 */

const RESUME_DATA = {
  name: 'E. HARIPRIYA',
  headline: 'Aspiring Full Stack Developer | Computer Science Engineering Student',
  contact: {
    email: 'haripriya200725@gmail.com',
    phone: '+91 7448607576',
    location: 'Salem, Tamil Nadu',
    linkedinLabel: 'linkedin.com/in/haripriya74486-fullstackdeveloper',
    linkedinUrl: 'https://www.linkedin.com/in/haripriya74486-fullstackdeveloper',
    githubLabel: 'github.com/haripriya-e12',
    githubUrl: 'https://github.com/haripriya-e12',
  },
  careerObjective:
    'Aspiring Full Stack Developer and B.E. Computer Science Engineering student at Mahendra College of Engineering, passionate about building user-friendly websites, developing modern web applications using the MERN stack, and continuously strengthening technical skills through practical projects.',
  // aboutMe:
  // 'I am E. Haripriya, a Computer Science Engineering student at Mahendra College of Engineering. I am passionate about programming, web development and learning new technologies. I am interested in building user-friendly websites and exploring Full Stack Development using the MERN stack. I continuously work on improving my technical skills through practical projects and learning experiences.',
  education: {
    degree: 'B.E. Computer Science Engineering',
    college: 'Mahendra College of Engineering',
    duration: '2025 - 2029',
    // score: '[CGPA / Percentage - Editable Placeholder]',
  },
  skills: [
    { label: 'Frontend', items: 'HTML, CSS, JavaScript' },
    { label: 'Programming Languages', items: 'C, C++' },
    { label: 'Backend & Database', items: 'Node.js, Express.js, MongoDB' },
    { label: 'Full Stack Focus', items: 'MERN Stack (MongoDB, Express.js, React.js, Node.js)' },
  ],
  internship: {
    role: 'Full Stack Developer Intern',
    domain: 'MERN Stack',
    company: 'LIVEWIRE',
    duration: '15 days',
    technologies: 'MongoDB, Express.js, React.js, Node.js',
    tasks: [
      'Developed responsive frontend interfaces and reusable UI components using React.js and JavaScript.',
      'Built REST APIs with Node.js and Express.js and integrated MongoDB for CRUD operations.',
    ],
    // certificate: '[Certificate ID / Verification URL - Editable Placeholder]',
  },
  project: {
    name: 'Personal Portfolio Website',
    tech: 'React.js, JavaScript, Tailwind CSS, Vite',
    summary:
      'Built a responsive personal developer portfolio from scratch to present my education, technical skills, internship experience, and contact profiles with clean navigation and a downloadable PDF resume.',
    links: 'https://github.com/haripriya-e12/portfolio',
  },
}

const OUTPUT_PATH = path.resolve(process.cwd(), 'public', 'assets', 'E_Haripriya_Resume.pdf')
fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true })

// A4 single-page setup (595.28 x 841.89 pt) with clean ATS-friendly margins
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 38, bottom: 34, left: 46, right: 46 },
  info: {
    Title: 'E. Haripriya - Resume',
    Author: 'E. Haripriya',
    Subject: 'Aspiring Full Stack Developer Resume',
    Keywords: 'E. Haripriya, Full Stack Developer, MERN Stack, Computer Science Engineering, HTML, CSS, JavaScript, C, C++, Node.js, Express.js, MongoDB',
  },
})

const writeStream = fs.createWriteStream(OUTPUT_PATH)
doc.pipe(writeStream)

const PAGE_WIDTH = doc.page.width
const MARGIN_LEFT = 46
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN_LEFT * 2

const COLORS = {
  navy: '#0F172A',
  accent: '#1E3A8A',
  subAccent: '#0E7490',
  text: '#1E293B',
  muted: '#475569',
  placeholder: '#64748B',
  rule: '#CBD5E1',
}

function drawSectionHeading(title) {
  doc.moveDown(0.55)
  const y = doc.y
  doc
    .font('Helvetica-Bold')
    .fontSize(10.5)
    .fillColor(COLORS.accent)
    .text(title.toUpperCase(), MARGIN_LEFT, y, { characterSpacing: 0.7 })

  const lineY = doc.y + 2
  doc
    .moveTo(MARGIN_LEFT, lineY)
    .lineTo(MARGIN_LEFT + CONTENT_WIDTH, lineY)
    .lineWidth(0.9)
    .strokeColor(COLORS.rule)
    .stroke()

  doc.y = lineY + 6
}

function drawBullet(text, color = COLORS.text) {
  const startY = doc.y
  doc
    .font('Helvetica-Bold')
    .fontSize(9.5)
    .fillColor(COLORS.subAccent)
    .text('•', MARGIN_LEFT + 6, startY)

  doc
    .font('Helvetica')
    .fontSize(9.4)
    .fillColor(color)
    .text(text, MARGIN_LEFT + 18, startY, {
      width: CONTENT_WIDTH - 18,
      lineGap: 1.5,
    })
  doc.moveDown(0.18)
}

// Header Block
doc
  .font('Helvetica-Bold')
  .fontSize(21)
  .fillColor(COLORS.navy)
  .text(RESUME_DATA.name, MARGIN_LEFT, 36)

doc
  .font('Helvetica-Bold')
  .fontSize(10.5)
  .fillColor(COLORS.subAccent)
  .text(RESUME_DATA.headline, MARGIN_LEFT, doc.y + 1)

doc.moveDown(0.35)

// Contact & Profile Row 1 (Editable placeholders)
doc
  .font('Helvetica')
  .fontSize(8.8)
  .fillColor(COLORS.muted)
  .text(
    `Email: ${RESUME_DATA.contact.email}   |   Phone: ${RESUME_DATA.contact.phone}   |   Location: ${RESUME_DATA.contact.location}  (Editable Placeholders)`,
    MARGIN_LEFT,
    doc.y,
    { width: CONTENT_WIDTH },
  )

// Profiles Row 2 (Clickable LinkedIn & GitHub URLs)
doc.moveDown(0.2)
const profileY = doc.y
doc
  .font('Helvetica-Bold')
  .fontSize(8.8)
  .fillColor(COLORS.text)
  .text('LinkedIn: ', MARGIN_LEFT, profileY, { continued: true })
  .font('Helvetica')
  .fillColor(COLORS.accent)
  .text(RESUME_DATA.contact.linkedinUrl, {
    link: RESUME_DATA.contact.linkedinUrl,
    underline: true,
    continued: true,
  })
  .fillColor(COLORS.muted)
  .text('   |   ', { link: null, underline: false, continued: true })
  .font('Helvetica-Bold')
  .fillColor(COLORS.text)
  .text('GitHub: ', { link: null, underline: false, continued: true })
  .font('Helvetica')
  .fillColor(COLORS.accent)
  .text(RESUME_DATA.contact.githubUrl, {
    link: RESUME_DATA.contact.githubUrl,
    underline: true,
  })

// Top Divider
const headerRuleY = doc.y + 6
doc
  .moveTo(MARGIN_LEFT, headerRuleY)
  .lineTo(MARGIN_LEFT + CONTENT_WIDTH, headerRuleY)
  .lineWidth(1.4)
  .strokeColor(COLORS.navy)
  .stroke()
doc.y = headerRuleY + 4

// 1. Career Objective
drawSectionHeading('Career Objective')
doc
  .font('Helvetica')
  .fontSize(9.5)
  .fillColor(COLORS.text)
  .text(RESUME_DATA.careerObjective, MARGIN_LEFT, doc.y, {
    width: CONTENT_WIDTH,
    lineGap: 1.8,
  })

// 2. About Me
// drawSectionHeading('About Me')
// doc
//   .font('Helvetica')
//   .fontSize(9.5)
//   .fillColor(COLORS.text)
//   .text(RESUME_DATA.aboutMe, MARGIN_LEFT, doc.y, {
//     width: CONTENT_WIDTH,
//     lineGap: 1.8,
  })

// 3. Education
drawSectionHeading('Education')
const eduY = doc.y
doc
  .font('Helvetica-Bold')
  .fontSize(10)
  .fillColor(COLORS.navy)
  .text(RESUME_DATA.education.degree, MARGIN_LEFT, eduY, { continued: true })
  .font('Helvetica')
  .fontSize(9.2)
  .fillColor(COLORS.placeholder)
  .text(`  (${RESUME_DATA.education.duration})`, { align: 'left' })

doc
  .font('Helvetica')
  .fontSize(9.5)
  .fillColor(COLORS.text)
  .text(RESUME_DATA.education.college, MARGIN_LEFT, doc.y + 1)

doc
  .font('Helvetica')
  .fontSize(9.1)
  .fillColor(COLORS.placeholder)
// .text(`Academic Score: ${RESUME_DATA.education.score}`, MARGIN_LEFT, doc.y + 1)

// 4. Technical Skills
drawSectionHeading('Technical Skills')
for (const row of RESUME_DATA.skills) {
  doc
    .font('Helvetica-Bold')
    .fontSize(9.4)
    .fillColor(COLORS.navy)
    .text(`${row.label}: `, MARGIN_LEFT, doc.y, { continued: true })
    .font('Helvetica')
    .fillColor(COLORS.text)
    .text(row.items, { width: CONTENT_WIDTH })
  doc.moveDown(0.18)
}

// 5. Internship Experience
drawSectionHeading('Internship')
doc
  .font('Helvetica-Bold')
  .fontSize(10)
  .fillColor(COLORS.navy)
  .text(`${RESUME_DATA.internship.role} (${RESUME_DATA.internship.domain})`, MARGIN_LEFT, doc.y)

doc
  .font('Helvetica')
  .fontSize(9.2)
  .fillColor(COLORS.placeholder)
  .text(
    `Company: ${RESUME_DATA.internship.company}   |   Duration: ${RESUME_DATA.internship.duration}`,
    MARGIN_LEFT,
    doc.y + 1,
    { width: CONTENT_WIDTH },
  )

doc
  .font('Helvetica-Bold')
  .fontSize(9.3)
  .fillColor(COLORS.text)
  .text('Technologies: ', MARGIN_LEFT, doc.y + 2, { continued: true })
  .font('Helvetica')
  .text(RESUME_DATA.internship.technologies)

doc.moveDown(0.25)
for (const task of RESUME_DATA.internship.tasks) {
  drawBullet(task, COLORS.placeholder)
}

// doc
//   .font('Helvetica-Bold')
//   .fontSize(9.1)
//   .fillColor(COLORS.text)
//   .text('Certificate: ', MARGIN_LEFT, doc.y + 1, { continued: true })
//   .font('Helvetica')
//   .fillColor(COLORS.placeholder)
//   .text(RESUME_DATA.internship.certificate)

// 6. Projects
drawSectionHeading('Projects')
doc
  .font('Helvetica-Bold')
  .fontSize(10)
  .fillColor(COLORS.navy)
  .text(RESUME_DATA.project.name, MARGIN_LEFT, doc.y, { continued: true })
  .font('Helvetica')
  .fontSize(9.1)
  .fillColor(COLORS.subAccent)
  .text(`  |  ${RESUME_DATA.project.tech}`)

doc
  .font('Helvetica')
  .fontSize(9.4)
  .fillColor(COLORS.text)
  .text(RESUME_DATA.project.summary, MARGIN_LEFT, doc.y + 2, {
    width: CONTENT_WIDTH,
    lineGap: 1.5,
  })

doc
  .font('Helvetica')
  .fontSize(9.1)
  .fillColor(COLORS.placeholder)
  .text(`Project Links: ${RESUME_DATA.project.links}`, MARGIN_LEFT, doc.y + 2)

// 7. Profiles
drawSectionHeading('Profiles')
doc
  .font('Helvetica-Bold')
  .fontSize(9.3)
  .fillColor(COLORS.navy)
  .text('LinkedIn: ', MARGIN_LEFT, doc.y, { continued: true })
  .font('Helvetica')
  .fillColor(COLORS.accent)
  .text(RESUME_DATA.contact.linkedinUrl, {
    link: RESUME_DATA.contact.linkedinUrl,
    underline: true,
  })

doc
  .font('Helvetica-Bold')
  .fontSize(9.3)
  .fillColor(COLORS.navy)
  .text('GitHub: ', MARGIN_LEFT, doc.y + 2, { continued: true })
  .font('Helvetica')
  .fillColor(COLORS.accent)
  .text(RESUME_DATA.contact.githubUrl, {
    link: RESUME_DATA.contact.githubUrl,
    underline: true,
  })

doc.end()

await new Promise((resolve, reject) => {
  writeStream.on('finish', resolve)
  writeStream.on('error', reject)
})

const stats = fs.statSync(OUTPUT_PATH)
console.log(`Generated ${OUTPUT_PATH} (${stats.size} bytes)`)
