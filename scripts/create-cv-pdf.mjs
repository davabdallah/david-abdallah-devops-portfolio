import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(__dirname, '../public/David-Abdallah-CV.pdf');

const lines = [
  { text: 'David Abdallah', size: 24, gap: 30 },
  { text: 'Senior Cloud & DevOps Technical Lead', size: 15, gap: 28 },
  { text: 'AWS | GCP | Terraform | Kubernetes | DevSecOps | CI/CD | CloudWatch | FinOps', size: 10, gap: 28 },
  { text: 'Profile', size: 16, gap: 22 },
  {
    text: '12+ years designing, migrating, and operating enterprise-grade cloud platforms on AWS and GCP.',
    size: 10,
    gap: 16
  },
  {
    text: 'AWS Community Builder with experience in DevSecOps, Terraform, Kubernetes, training, bootcamps, and mentoring engineers.',
    size: 10,
    gap: 24
  },
  { text: 'Current Role and Achievements', size: 16, gap: 22 },
  { text: '- Cloud DevOps Tech Lead, Deloitte (May 2024 - Present)', size: 10, gap: 15 },
  { text: '- Designed secure AWS and GCP architectures from customer requirements', size: 10, gap: 15 },
  { text: '- Reduced CloudWatch monthly cost from $1,200 to $150, approximately 87%', size: 10, gap: 15 },
  { text: '- Led penetration testing remediation, GTOM compliance, cloud delivery, and AWS training', size: 10, gap: 24 },
  { text: 'Previous Experience', size: 16, gap: 22 },
  { text: '- Atos: Terraform AWS/GCP, DevSecOps, Jenkins, Docker, Kubernetes, and OpenShift', size: 10, gap: 15 },
  { text: '- _VOIS: AWS reseller, Microsoft CSP, and GCP account migrations across Europe', size: 10, gap: 15 },
  { text: '- Orange Egypt: Private Cloud, Windows Server, Exchange, SCOM, SSO, and support', size: 10, gap: 24 },
  { text: 'Training and Credentials', size: 16, gap: 22 },
  { text: '- Sprints instructor: AWS Cloud Computing course, 4 live cohorts, labs, and Q&A', size: 10, gap: 15 },
  { text: '- 10 credentials across FinOps, Deloitte architecture, GCP, AWS, and Terraform', size: 10, gap: 15 },
  { text: '- Coached 10 engineers and led a 4-session internal DevOps knowledge-sharing series', size: 10, gap: 24 },
  { text: 'Contact', size: 16, gap: 22 },
  { text: 'Email: dav.abdallah@outlook.com', size: 10, gap: 15 },
  { text: 'LinkedIn: https://www.linkedin.com/in/david-abdallah-b6b46092/', size: 10, gap: 15 },
  { text: 'GitHub: https://github.com/davabdallah', size: 10, gap: 15 }
];

function escapePdfText(text) {
  return text.replaceAll('\\', '\\\\').replaceAll('(', '\\(').replaceAll(')', '\\)');
}

const content = [
  'BT',
  '50 792 Td',
  ...lines.flatMap((line, index) => {
    const commands = [];
    if (index > 0) {
      commands.push(`0 -${line.gap} Td`);
    }
    commands.push(`/F1 ${line.size} Tf`);
    commands.push(`(${escapePdfText(line.text)}) Tj`);
    return commands;
  }),
  'ET'
].join('\n');

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  `<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`
];

let pdf = '%PDF-1.4\n';
const offsets = [0];

objects.forEach((object, index) => {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
});

const xrefStart = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objects.length + 1}\n`;
pdf += '0000000000 65535 f \n';
offsets.slice(1).forEach((offset) => {
  pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
});
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, pdf);
console.log(`Generated ${outputPath}`);
