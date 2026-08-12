import { portfolio } from "../src/content.js";
import { validatePublicPortfolio } from "../src/validate.js";

const issues = validatePublicPortfolio(portfolio);

if (issues.length > 0) {
  console.error("Public Portfolio validation failed:");
  issues.forEach((issue) => console.error(`- ${issue}`));
  process.exitCode = 1;
} else {
  console.log("Public Portfolio validation passed.");
}
