const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const doc = new PDFDocument({ margin: 50, size: 'A4' });

const dir = path.join(__dirname, 'public', 'assets');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

doc.pipe(fs.createWriteStream(path.join(dir, 'Laiba_Waheed_CV.pdf')));

// ─── Color Palette ────────────────────────────────────────────────────────────
const navy   = '#0f172a';
const slate  = '#475569';
const teal   = '#0d9488';
const blue   = '#2563eb';

// ─── Header ───────────────────────────────────────────────────────────────────
doc.rect(0, 0, 595.28, 130).fill(navy);
doc.fontSize(30).fillColor('#ffffff').font('Helvetica-Bold').text('LAIBA WAHEED', 50, 40, { align: 'center' });
doc.fontSize(13).fillColor(teal).text('Frontend Developer  |  UI/UX Designer', { align: 'center' });
doc.moveDown(0.5);
doc.fontSize(10).fillColor('#94a3b8').text(
  '+92 326 8550158  •  wlaiba21@gmail.com  •  Lahore, Pakistan',
  { align: 'center' }
);

doc.fillColor(navy).font('Helvetica');
doc.y = 145;

// ─── Helpers ─────────────────────────────────────────────────────────────────
function sectionTitle(label) {
  doc.moveDown(0.8);
  doc.fontSize(12).fillColor(navy).font('Helvetica-Bold').text(label.toUpperCase());
  doc.moveDown(0.2);
  doc.moveTo(50, doc.y).lineTo(545, doc.y).lineWidth(1.5).stroke(teal);
  doc.moveDown(0.6);
  doc.font('Helvetica');
}

function bullet(text) {
  doc.fontSize(10).fillColor(slate).text(`  •  ${text}`, { indent: 10 });
}

// ─── Career Objective ─────────────────────────────────────────────────────────
sectionTitle('Career Objective');
doc.fontSize(10).fillColor(slate).text(
  'A passionate and creative BSCS graduate seeking an opportunity as a Frontend Developer and UI/UX Designer. Skilled in designing user-friendly interfaces using Figma and Canva, developing responsive web applications using React.js, HTML, CSS, JavaScript, and integrating backend APIs. Passionate about creating modern, interactive, and accessible user experiences while continuously learning new technologies.',
  { align: 'justify' }
);

// ─── Education ────────────────────────────────────────────────────────────────
sectionTitle('Education');

doc.fontSize(11).fillColor(navy).font('Helvetica-Bold').text('Bachelor of Science in Computer Science  (BS CS)', { continued: true });
doc.font('Helvetica').fillColor(slate).fontSize(10).text('   2022 – 2026');
doc.fontSize(10).fillColor(teal).text('University of Education  •  Fresh Graduate');
doc.moveDown(0.6);

doc.fontSize(11).fillColor(navy).font('Helvetica-Bold').text('Intermediate – ICS (Physics)', { continued: true });
doc.font('Helvetica').fillColor(slate).fontSize(10).text('   2020 – 2022');
doc.fontSize(10).fillColor(teal).text('BISE Lahore');
doc.moveDown(0.6);

doc.fontSize(11).fillColor(navy).font('Helvetica-Bold').text('Matric – Computer Science', { continued: true });
doc.font('Helvetica').fillColor(slate).fontSize(10).text('   2018 – 2020');
doc.fontSize(10).fillColor(teal).text('BISE Lahore');

// ─── Technical Skills ─────────────────────────────────────────────────────────
sectionTitle('Technical Skills');

const skillCols = [
  ['Frontend', 'HTML5 • CSS3 • JavaScript • React.js • Bootstrap • Responsive Design'],
  ['UI/UX Design', 'Figma • Canva • Wireframing • Prototyping • UI Design'],
  ['Backend', 'Node.js • Express.js • MongoDB • REST APIs'],
  ['Tools', 'VS Code • Git & GitHub • Postman • npm'],
  ['MS Office', 'MS Word • MS PowerPoint • MS Excel'],
];
skillCols.forEach(([cat, val]) => {
  doc.fontSize(10).fillColor(navy).font('Helvetica-Bold').text(`${cat}: `, { continued: true });
  doc.font('Helvetica').fillColor(slate).text(val);
  doc.moveDown(0.3);
});

// ─── Experience ───────────────────────────────────────────────────────────────
sectionTitle('Professional Experience');

doc.fontSize(11).fillColor(navy).font('Helvetica-Bold').text('Home Tutor (Part-Time)');
doc.font('Helvetica').fontSize(10).fillColor(teal).text('Private Teaching  •  Lahore, Pakistan  •  2022 – Present (4+ Years)');
doc.moveDown(0.4);
['Taught Computer Science, Mathematics, English, and Basic IT from primary to Intermediate (ICS, FSc, FA) levels.',
 'Prepared students for school board examinations, assessments, and assignments.',
 'Created personalized lesson plans and progress trackers based on student needs.',
 'Built strong analytical, communication, and problem-solving skills through one-on-one mentorship.'].forEach(bullet);

// ─── Projects ─────────────────────────────────────────────────────────────────
sectionTitle('Projects');

doc.fontSize(11).fillColor(navy).font('Helvetica-Bold').text('Waste2Worth – AI Powered Smart Recycling Marketplace');
doc.font('Helvetica').fontSize(10).fillColor(blue).text('Role: Frontend Developer & UI/UX Designer');
doc.fillColor(teal).text('Tech: React.js • JavaScript • HTML5 • CSS3 • Bootstrap • Node.js • Express.js • MongoDB');
doc.moveDown(0.3);
['Designed complete UI/UX in Figma with wireframes and modern interfaces.',
 'Developed frontend using React.js, HTML5, CSS3, JavaScript, and Bootstrap.',
 'Integrated backend APIs using Node.js, Express.js and MongoDB.',
 'Built responsive dashboards and marketplace pages.',
 'Ensured cross-browser compatibility and mobile-first responsive layouts.'].forEach(bullet);


// ─── Soft Skills ──────────────────────────────────────────────────────────────
sectionTitle('Soft Skills');
doc.fontSize(10).fillColor(slate).text('Communication  •  Teamwork  •  Problem Solving  •  Creativity  •  Time Management');

// ─── Languages ────────────────────────────────────────────────────────────────
sectionTitle('Languages');
doc.fontSize(10).fillColor(slate).text('English  (Fluent)     •     Urdu  (Native)');

doc.end();
console.log('✅  Laiba Waheed CV generated at public/assets/Laiba_Waheed_CV.pdf');
