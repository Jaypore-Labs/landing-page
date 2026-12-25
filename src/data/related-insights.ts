// Hand-picked articles linked from the commercial pages. Contextual links
// from service and industry pages to supporting articles help readers and
// tell search engines which articles support which offer.
// Every slug must exist in content/blog; the build fails if one doesn't.

export const industryInsights: Record<string, string[]> = {
  healthcare: ["agents-in-healthcare", "hipaa-and-ai", "medieval-scribes-ai-scribes", "agents-in-pharma", "agents-in-mental-health", "pii-in-test-fixtures"],
  "financial-services": ["agents-in-finance-compliance", "claude-code-forecast-commentary", "eu-ai-act-engineering-impact", "ai-procurement-questions", "pii-in-test-fixtures", "ai-inference-explained"],
  insurance: ["agents-in-insurance", "hallucination-checks", "eu-ai-act-engineering-impact", "building-your-first-eval-set", "ai-procurement-questions", "confidence-calibration"],
  legal: ["agents-in-legal", "hallucination-checks", "rag-is-a-public-library", "confidence-calibration", "eu-ai-act-engineering-impact", "rag-vs-fine-tuning"],
  manufacturing: ["agents-in-manufacturing", "agents-in-energy", "agents-in-utilities", "self-healing-pipelines", "ai-incident-response", "agents-in-construction"],
  logistics: ["agents-in-logistics", "agents-in-maritime", "agents-in-aviation", "agent-supervision-loops", "ai-latency-budgets", "multi-model-routing"],
  retail: ["agents-in-retail", "agents-in-fashion", "agents-in-customer-support", "semantic-caching", "ab-testing-ai-agents", "is-saas-dead"],
  "education-research": ["agents-in-museums", "agents-in-publishing", "ai-for-data-scientists", "agents-in-libraries", "rag-vs-fine-tuning", "agents-in-non-profit"],
};

export const pageInsights = {
  services: ["mvp-to-scale-saas-journey", "building-electron-apps-that-scale", "ai-for-cto", "mcp-servers-for-enterprise", "software-engineering-teams-2027-playbook", "ai-inference-explained"],
  solutions: ["why-ai-first-development-matters", "agent-maturity-curve", "ai-procurement-questions", "how-ai-changes-software-engineering-2027", "is-saas-dead", "ai-for-cto"],
  portfolio: ["mvp-to-scale-saas-journey", "building-electron-apps-that-scale", "ai-team-scaling", "best-ai-model-for-coding-december-2026", "agents-in-healthcare", "software-engineering-teams-2027-playbook"],
} as const;
