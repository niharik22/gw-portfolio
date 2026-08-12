const privateDetailPatterns = [
  /ticket\s*(id|number|#)/i,
  /policy\s*(id|number|#)/i,
  /claim\s*(id|number|#)/i,
  /environment\s*(name|url)/i,
  /database\s*(table|field|column)/i,
  /customer\s*(count|data)/i,
  /failure\s*rate/i,
];

const prohibitedPilotPatterns = [
  /\bdeployed\b/i,
  /\bproduction(?:-ready)?\b/i,
  /\bautonomous\b/i,
  /\bself-learning\b/i,
];

export function validatePublicPortfolio(portfolio) {
  const issues = [];
  const publicCopy = JSON.stringify(portfolio);

  if (portfolio.accelerators.some(({ status }) => status !== "In design / pilot")) {
    issues.push("Every AI Delivery Accelerator must be marked In design / pilot.");
  }

  for (const accelerator of portfolio.accelerators) {
    const acceleratorCopy = JSON.stringify(accelerator);
    for (const pattern of prohibitedPilotPatterns) {
      if (pattern.test(acceleratorCopy)) {
        issues.push(
          `${accelerator.title} uses prohibited delivery language: ${pattern.source}.`,
        );
      }
    }
  }

  for (const pattern of privateDetailPatterns) {
    if (pattern.test(publicCopy)) {
      issues.push(`Public copy may expose private implementation detail: ${pattern.source}.`);
    }
  }

  if (portfolio.caseStudies.some(({ evidence }) => evidence.length > 2)) {
    issues.push("A Case Study contains more than two public evidence points.");
  }

  if (portfolio.credentials.some(({ name }) => /SAS|Associate.*Guidewire/i.test(name))) {
    issues.push("An excluded legacy credential is present.");
  }

  if (portfolio.contacts.some(({ href }) => /resume|\.pdf$/i.test(href))) {
    issues.push("A résumé download is present.");
  }

  return issues;
}
