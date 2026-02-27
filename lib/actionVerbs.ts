export const actionVerbsByCategory: Record<string, string[]> = {
  Leadership: [
    "Led", "Managed", "Directed", "Supervised", "Coordinated",
    "Mentored", "Guided", "Oversaw", "Spearheaded", "Championed",
  ],
  Achievement: [
    "Achieved", "Delivered", "Exceeded", "Improved", "Boosted",
    "Increased", "Reduced", "Optimized", "Accelerated", "Transformed",
  ],
  Technical: [
    "Developed", "Engineered", "Architected", "Implemented", "Deployed",
    "Automated", "Integrated", "Migrated", "Refactored", "Designed",
  ],
  Analysis: [
    "Analyzed", "Evaluated", "Assessed", "Identified", "Researched",
    "Diagnosed", "Monitored", "Tracked", "Measured", "Forecasted",
  ],
  Communication: [
    "Presented", "Negotiated", "Collaborated", "Partnered", "Facilitated",
    "Trained", "Advised", "Consulted", "Communicated", "Reported",
  ],
  Creation: [
    "Created", "Built", "Launched", "Established", "Founded",
    "Designed", "Produced", "Generated", "Crafted", "Authored",
  ],
};

export const allActionVerbs: string[] = Object.values(
  actionVerbsByCategory
).flat();

export function suggestVerbs(input: string, limit = 6): string[] {
  if (!input) return allActionVerbs.slice(0, limit);
  const lower = input.toLowerCase();
  return allActionVerbs
    .filter((v) => v.toLowerCase().startsWith(lower))
    .slice(0, limit);
}
