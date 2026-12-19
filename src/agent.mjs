import fs from 'node:fs';
import path from 'node:path';

export function auditFrontendMarkup(html, file = 'index.html') {
  const findings = [];
  if (file.endsWith('.html') && !/name=["']viewport["']/i.test(html)) {
    findings.push({ file, rule: 'responsive-viewport', severity: 'medium', message: 'Missing responsive viewport meta tag.' });
  }
  for (const m of html.matchAll(/<img\b([^>]*)>/gi)) {
    if (!/\balt\s*=/.test(m[1])) {
      findings.push({ file, rule: 'img-alt', severity: 'high', message: 'Image element missing alt attribute.' });
    }
  }
  if (/<html(?![^>]*\blang=)/i.test(html)) {
    findings.push({ file, rule: 'html-lang', severity: 'low', message: 'Root <html> element missing lang attribute.' });
  }
  return findings;
}

export async function runAgent(input = {}) {
  if (input.html) {
    const findings = auditFrontendMarkup(input.html, input.file || 'inline.html');
    return { status: 'completed', findingsCount: findings.length, findings };
  }
  const targetDir = path.resolve(input.targetDir || process.cwd());
  const findings = [];
  const walk = (d) => {
    if (!fs.existsSync(d)) return;
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (['node_modules', '.git', 'dist'].includes(e.name)) continue;
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else if (/\.(html|tsx|jsx)$/.test(e.name)) {
        findings.push(...auditFrontendMarkup(fs.readFileSync(full, 'utf8'), path.relative(targetDir, full)));
      }
    }
  };
  walk(targetDir);
  return { status: 'completed', findingsCount: findings.length, findings };
}