// Hand-picked articles linked from the commercial pages. Contextual links
// from service and industry pages to supporting articles help readers and
// tell search engines which articles support which offer.
// Every slug must exist in content/blog and be indexable (not `index: false`);
// the build fails otherwise.

export const industryInsights: Record<string, string[]> = {
  healthcare: ["agents-in-healthcare", "hipaa-and-ai", "medieval-scribes-ai-scribes", "agents-in-pharma", "hallucination-checks", "pii-in-test-fixtures"],
  "financial-services": ["agents-in-finance-compliance", "claude-code-forecast-commentary", "eu-ai-act-engineering-impact", "ai-procurement-questions", "pii-in-test-fixtures", "ai-inference-explained"],
  insurance: ["agents-in-insurance", "hallucination-checks", "eu-ai-act-engineering-impact", "building-your-first-eval-set", "ai-procurement-questions", "what-makes-an-eval-good"],
  legal: ["agents-in-legal", "hallucination-checks", "rag-is-a-public-library", "what-makes-an-eval-good", "eu-ai-act-engineering-impact", "rag-vs-fine-tuning"],
  manufacturing: ["agents-in-manufacturing", "ai-inference-explained", "ai-cost-attribution", "agent-supervision-loops", "ai-incident-response", "ai-feature-flags"],
  logistics: ["agents-in-logistics", "ai-incident-response", "ai-and-air-traffic-control", "agent-supervision-loops", "semantic-caching", "multi-model-routing"],
  retail: ["agents-in-retail", "agents-in-fashion", "agents-in-customer-support", "semantic-caching", "ab-testing-ai-agents", "is-saas-dead"],
  "education-research": ["agents-in-education", "rag-is-a-public-library", "building-your-first-eval-set", "vector-db-architecture", "rag-vs-fine-tuning", "what-makes-an-eval-good"],
};

export const pageInsights = {
  services: ["ai-agent-build-stack", "building-electron-apps-that-scale", "ai-for-cto", "mcp-servers-for-enterprise", "software-engineering-teams-2027-playbook", "ai-inference-explained"],
  solutions: ["top-open-source-ai-github-repos-enterprise", "agent-maturity-curve", "ai-procurement-questions", "how-ai-changes-software-engineering-2027", "is-saas-dead", "ai-for-cto"],
  portfolio: ["ai-agent-build-stack", "building-electron-apps-that-scale", "hire-developer-fix-lovable-app", "best-ai-model-for-coding-december-2026", "agents-in-healthcare", "software-engineering-teams-2027-playbook"],
} as const;
