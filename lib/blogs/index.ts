import type { Blog } from "./types";
import { oauthApprovalGate } from "./oauth-approval-gate";

export type { Blog, Block } from "./types";

// Newest first. Add a new post by creating a file in this folder and listing it here.
export const BLOGS: Blog[] = [oauthApprovalGate];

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
