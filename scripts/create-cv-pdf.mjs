import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(__dirname, '../public/David-Abdallah-CV.pdf');

const lines = [
  { text: 'David Abdallah', size: 24, gap: 30 },
  { text: 'Senior Cloud & DevOps Technical Lead', size: 15, gap: 28 },
  { text: 'AWS | GCP | Terraform | Kubernetes | DevSecOps | CI/CD | Cloud Security | FinOps', size: 10, gap: 28 },
  { text: 'Profile', size: 16, gap: 22 },
  {
    text: 'Senior cloud and DevOps technical lead with 12+ years of experience designing, securing, automating, and operating production infrastructure.',
    size: 10,
    gap: 16
  },
  {
    text: 'Experienced in enterprise cloud initiatives, production migrations, multi-account AWS environments, cost optimization, security hardening, and mentoring engineers.',
    size: 10,
    gap: 24
  },
  { text: 'Core Expertise', size: 16, gap: 22 },
  { text: '- AWS and GCP cloud architecture', size: 10, gap: 15 },
  { text: '- Terraform infrastructure as code and reusable modules', size: 10, gap: 15 },
  { text: '- Kubernetes, EKS, OpenShift, and Docker platforms', size: 10, gap: 15 },
  { text: '- Jenkins and GitHub Actions CI/CD modernization', size: 10, gap: 15 },
  { text: '- DevSecOps, cloud security, Linux administration, observability, and FinOps', size: 10, gap: 24 },
  { text: 'Highlighted Projects', size: 16, gap: 22 },
  { text: '- Enterprise Jenkins Migration', size: 10, gap: 15 },
  { text: '- AWS Multi-Account Platform', size: 10, gap: 15 },
  { text: '- DevSecOps Platform', size: 10, gap: 15 },
  { text: '- GeoServer Infrastructure Recovery', size: 10, gap: 15 },
  { text: '- AWS Cost Optimization Initiative', size: 10, gap: 15 },
  { text: '- Agentic AI Cloud Platform', size: 10, gap: 24 },
  { text: 'Certifications and Recognition', size: 16, gap: 22 },
  { text: '- AWS Community Builder', size: 10, gap: 15 },
  { text: '- AWS Certified DevOps Engineer - Professional', size: 10, gap: 15 },
  { text: '- Google Cloud Professional Cloud Architect', size: 10, gap: 15 },
  { text: '- HashiCorp Terraform Associate', size: 10, gap: 24 },
  { text: 'Contact', size: 16, gap: 22 },
  { text: 'Email: contact@davidabdallah.dev', size: 10, gap: 15 },
  { text: 'LinkedIn: https://www.linkedin.com/in/davidabdallah', size: 10, gap: 15 },
  { text: 'GitHub: https://github.com/davidabdallah', size: 10, gap: 15 }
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
