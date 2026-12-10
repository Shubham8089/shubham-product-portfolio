import type { Blog } from "./types";
import { oauthApprovalGate } from "./oauth-approval-gate";
import { twoUsers } from "./two-users";
import { apiAccessIsPricing } from "./api-access-is-pricing";
import { sixStops } from "./six-stops";
import { docsByJob } from "./docs-by-job";
import { webhooks } from "./webhooks";
import { nativeApiZapier } from "./native-api-zapier";
import { timeToFirstCall } from "./time-to-first-call";
import { consentIntegration } from "./consent-integration";
import { breakingChange } from "./breaking-change";
import { scopesReview } from "./scopes-review";
import { agentUser } from "./agent-user";
import { customIntegration } from "./custom-integration";
import { consentRecord } from "./consent-record";
import { connectorData } from "./connector-data";
import { seriesRecap } from "./series-recap";

export type { Blog, Block } from "./types";

// Series order (post 1 first). Add a post by creating a file in this folder and listing it here.
export const BLOGS: Blog[] = [
  oauthApprovalGate,
  twoUsers,
  apiAccessIsPricing,
  sixStops,
  docsByJob,
  webhooks,
  nativeApiZapier,
  timeToFirstCall,
  consentIntegration,
  breakingChange,
  scopesReview,
  agentUser,
  customIntegration,
  consentRecord,
  connectorData,
  seriesRecap,
];

export function getBlogBySlug(slug: string) {
  return BLOGS.find((b) => b.slug === slug);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
