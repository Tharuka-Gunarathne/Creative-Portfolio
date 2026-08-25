const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const doc = new PDFDocument({ margin: 40, size: 'A4' });
const outputPath = path.join(__dirname, '../assets/CV_Tharuka_Gunarathne.pdf');
doc.pipe(fs.createWriteStream(outputPath));

// Colors
const primaryColor = '#1e293b'; // Slate dark
const accentColor = '#2563eb';  // Royal blue
const textMuted = '#64748b';    // Muted slate
const textColor = '#334155';

// Header
doc.fillColor(primaryColor).fontSize(22).font('Helvetica-Bold').text('THARUKA GUNARATHNE', { align: 'left' });
doc.fontSize(11).font('Helvetica-Bold').fillColor(accentColor).text('Aspiring DevOps/SRE Engineer | AWS 2X Certified | CIMA (Strategic Level)');
doc.fontSize(9.5).font('Helvetica').fillColor(primaryColor).text('Local Committee Vice President - AIESEC in USJ  |  BSc (Hons) BIS Undergraduate');
doc.moveDown(0.3);

doc.fontSize(8.5).fillColor(textMuted).text('Email: tharukagunaratne2003@gmail.com  |  Phone: +94 77 123 4567  |  Location: Colombo, Sri Lanka');
doc.text('LinkedIn: linkedin.com/in/tharuka-gunarathne-5a16572b5  |  GitHub: github.com/Tharuka-Gunarathne');

doc.moveDown(0.6);
doc.strokeColor('#e2e8f0').lineWidth(1).moveTo(40, doc.y).lineTo(555, doc.y).stroke();
doc.moveDown(0.6);

// Helper for section headings
function addSectionHeader(title) {
  doc.fillColor(accentColor).fontSize(11.5).font('Helvetica-Bold').text(title.toUpperCase());
  doc.moveDown(0.2);
  doc.strokeColor('#cbd5e1').lineWidth(0.5).moveTo(40, doc.y).lineTo(555, doc.y).stroke();
  doc.moveDown(0.4);
}

// 1. Professional Summary
addSectionHeader('Professional Summary');
doc.fillColor(textColor).fontSize(9).font('Helvetica')
  .text('Aspiring DevOps & Site Reliability Engineer and Business Information Systems undergraduate at the University of Sri Jayewardenepura. AWS 2X Certified (Solutions Architect Associate & Cloud Practitioner) and CIMA Strategic Level candidate. Demonstrates leadership as LCVP at AIESEC in USJ, blending cloud architecture, system administration, web engineering, financial management, and international team leadership.', { align: 'justify' });
doc.moveDown(0.8);

// 2. Education
addSectionHeader('Education');
doc.fillColor(primaryColor).fontSize(10).font('Helvetica-Bold').text('University of Sri Jayewardenepura');
doc.fillColor(textMuted).fontSize(8.5).font('Helvetica-Oblique').text('BSc Honours in Business Information Systems, Information Technology  |  Feb 2024 – 2028  |  GPA: 3.92');
doc.fillColor(textColor).fontSize(8.5).font('Helvetica')
  .text('• Focused on Database Design, Systems Analysis & Design, Back-End Web Development, Enterprise Architecture, and System Administration.');
doc.moveDown(0.3);

doc.fillColor(primaryColor).fontSize(10).font('Helvetica-Bold').text('CIMA (Chartered Institute of Management Accountants)');
doc.fillColor(textMuted).fontSize(8.5).font('Helvetica-Oblique').text('Accounting and Business / Management  |  Mar 2023 – Aug 2025');
doc.fillColor(textColor).fontSize(8.5).font('Helvetica')
  .text('• Strategic Level (Reading)  |  Diploma in Management Accounting (2024)  |  Certificate in Business Accounting (2023)');
doc.moveDown(0.3);

doc.fillColor(primaryColor).fontSize(10).font('Helvetica-Bold').text('Nalanda College Colombo');
doc.fillColor(textMuted).fontSize(8.5).font('Helvetica-Oblique').text('Primary & Secondary Education  |  2009 – 2022');
doc.fillColor(textColor).fontSize(8.5).font('Helvetica')
  .text('• G.C.E. A/L (Commerce Stream): 3 A\'s  |  G.C.E. O/L: 9 A\'s');
doc.text('• Activities: Junior Western Music Band (2015–2018), Econ Society, Commerce Society');
doc.moveDown(0.8);

// 3. Certifications
addSectionHeader('Certifications');
doc.fillColor(textColor).fontSize(8.5).font('Helvetica')
  .text('• AWS Certified Solutions Architect – Associate — Amazon Web Services (Issued Jun 2026 – Exp Jun 2029)')
  .text('• AWS Certified Cloud Practitioner — Amazon Web Services (Issued Apr 2026 – Exp Apr 2029)')
  .text('• Diploma in Management Accounting — CIMA (Issued Sep 2024)')
  .text('• Certificate in Business Accounting — CIMA (Issued Nov 2023)')
  .text('• Programming for Everybody (Getting Started with Python) — University of Michigan (Issued Nov 2024)');
doc.moveDown(0.8);

// 4. Leadership & Organizational Experience
addSectionHeader('Leadership & Organizational Experience');
doc.fillColor(primaryColor).fontSize(9.5).font('Helvetica-Bold').text('AIESEC in Sri Lanka / AIESEC in USJ');
doc.fillColor(textMuted).fontSize(8.5).font('Helvetica-Oblique').text('Local Committee Vice President (LCVP) – Incoming Global Talent/Teacher  |  Feb 2026 – Present');
doc.fillColor(textColor).fontSize(8.5).font('Helvetica')
  .text('• Leading international recruitment, exchange matching, IR strategy, and HR operations for incoming global talent.');
doc.moveDown(0.3);

doc.fillColor(primaryColor).fontSize(9).font('Helvetica-Bold').text('Key AIESEC Leadership Roles (2025 – 2026):');
doc.fillColor(textColor).fontSize(8.5).font('Helvetica')
  .text('• Event Manager – Sports LCM (May 2026 – Jul 2026)')
  .text('• Team Leader – Team IR-Incoming Global Talent/Teacher (M&IR) (Aug 2025 – Jan 2026)')
  .text('• Team Leader – Entity Strategy-Business Development (Aug 2025 – Jan 2026)')
  .text('• Member of the Month (August 2025) & Talent Management Member (Aug 2025 – Jan 2026)')
  .text('• OCVP Partnership Development – Avurudu LCM (Mar 2025 – Apr 2025)');
doc.moveDown(0.8);

// 5. Technical Skills
addSectionHeader('Technical Skills & Tools');
doc.fillColor(primaryColor).fontSize(8.5).font('Helvetica-Bold').text('Cloud & Infrastructure: ', { continued: true })
  .font('Helvetica').fillColor(textColor).text('AWS (EC2, EBS, S3, IAM), Cloud Computing, Linux System Administration, DevOps Basics, Docker.');
doc.moveDown(0.2);
doc.fillColor(primaryColor).fontSize(8.5).font('Helvetica-Bold').text('Web Development & DB: ', { continued: true })
  .font('Helvetica').fillColor(textColor).text('Back-End Web Development, HTML5/CSS3, JavaScript, Python, SQL, Database Design.');
doc.moveDown(0.2);
doc.fillColor(primaryColor).fontSize(8.5).font('Helvetica-Bold').text('Finance & Management: ', { continued: true })
  .font('Helvetica').fillColor(textColor).text('Management Accounting, Financial Reporting, Project Management, Business Economics, Pitching.');

doc.end();
console.log('PDF resume successfully updated at:', outputPath);
