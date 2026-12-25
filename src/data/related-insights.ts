// Hand-picked articles linked from the commercial pages. Contextual links
// from service and industry pages to supporting articles help readers and
// tell search engines which articles support which offer.
// Every slug must exist in content/blog; the build fails if one doesn't.

export const industryInsights: Record<string, string[]> = {
  healthcare: ["agents-in-healthcare", "hipaa-and-ai", "medieval-scribes-ai-scribes", "agents-in-pharma", "agents-in-mental-health", "privacy-tests-ai"],
  "financial-services": ["agents-in-finance-compliance", "claude-code-ap-audit", "eu-ai-act-engineering-impact", "ai-procurement-questions", "pii-in-test-fixtures", "ai-inference-explained"],
  insurance: ["agents-in-insurance", "agents-that-explain", "eu-ai-act-engineering-impact", "human-eval-workflows", "ai-procurement-questions", "confidence-calibration"],
  legal: ["agents-in-legal", "hallucination-checks", "rag-is-a-public-library", "agents-that-explain", "eu-ai-act-engineering-impact", "evals-for-retrieval"],
  manufacturing: ["agents-in-manufacturing", "agents-in-energy", "agents-in-utilities", "self-healing-pipelines", "ai-incident-response", "ml-feature-store-rewrites"],
  logistics: ["agents-in-logistics", "agents-in-maritime", "agents-in-aviation", "multi-agent-orchestration", "ai-latency-budgets", "fallback-chains"],
  retail: ["agents-in-retail", "agents-in-fashion", "agents-in-customer-support", "semantic-caching", "ab-testing-ai-agents", "is-saas-dead"],
  "education-research": ["agents-in-education", "agents-in-research", "ai-for-data-scientists", "agents-in-libraries", "rag-vs-fine-tuning", "agents-in-non-profit"],
};

export const pageInsights = {
  services: ["mvp-to-scale-saas-journey", "building-electron-apps-that-scale", "ai-for-cto", "mcp-servers-for-enterprise", "software-engineering-teams-2027-playbook", "ai-inference-explained"],
  solutions: ["why-ai-first-development-matters", "agent-maturity-curve", "ai-procurement-questions", "how-ai-changes-software-engineering-2027", "is-saas-dead", "architect-vendor-comparison"],
  portfolio: ["mvp-to-scale-saas-journey", "building-electron-apps-that-scale", "ai-team-scaling", "best-ai-model-for-coding-december-2026", "agents-in-healthcare", "agents-in-research"],
} as const;
