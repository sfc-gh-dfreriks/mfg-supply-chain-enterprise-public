// Page ids the ported Ontology & scenarios pages navigate with, mapped onto this app's sidebar ids.
export type PageId = "model" | "snowflake" | "sense" | "sense-drafts" | "sense-ask" | "ask" | "scenario" | "ripple" | "mitigation" | "execute";

export const ONT_PAGE: Record<PageId, string> = {
  model: "ont-model", snowflake: "ont-agent", sense: "ont-sense", "sense-drafts": "ont-sense-drafts", "sense-ask": "ont-sense-ask",
  ask: "ask-cortex", scenario: "ont-scenario", ripple: "ont-ripple", mitigation: "ont-mitigation", execute: "ont-execute",
};

/** Suggested questions for the domain-wide Ask Cortex topic "ontology" and the Ask with Sense page. */
export const DOMAIN_SUGGESTIONS = [
  "Which supplier hub or plant is our biggest single point of failure, and why?",
  "Which preset scenario costs the most, and how much of it can we recover?",
  "Which plant has the least capacity headroom and the thinnest inventory buffer?",
  "What does the ontology say a Plant is, and which data is bound to it?",
  "Which recovery actions does the ontology govern, and what must be true before each can run?",
];
