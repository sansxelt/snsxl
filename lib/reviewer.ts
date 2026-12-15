import "server-only";

// The original reviewer page and the two addresses previously sent to reviewers.
// These labels authorize only the review copy and never issue a portfolio session.
const shares = new Set(["review", "bypass283", "yc-w27"]);

export function isReviewerLink(share: string) {
  return shares.has(share);
}

type ReviewedImage = {
  sha256: string;
  masks: [left: number, top: number, width: number, height: number][];
};

// Bind each mask to the approved source so replacing a private screenshot
// cannot silently publish new content under the same name.
export const reviewedImages = new Map<string, ReviewedImage>([
  ["quataun-role.jpg", {
    sha256: "1c99599faa76ffa8f245447408c741dd80ef870202f2405165e7a923fe110568",
    masks: [[63, 200, 37, 13], [63, 213, 43, 12]],
  }],
  ["secretverse-role.jpg", {
    sha256: "31133fa1abd8dcffeb25cd297c0d911548ce690e91523701b69a04a26d6fe14c",
    masks: [[63, 194, 40, 14], [63, 208, 43, 12]],
  }],
  ["evade-role.jpg", {
    sha256: "4ab4b86036f54fe8c171c5740c4569af8faba8fb86aaa7f1645bcf69190d1814",
    masks: [[50, 58, 64, 19]],
  }],
  ["tiny-lab-role.jpg", {
    sha256: "a2bb239c47bccc8e45da7ae18368ccde1c3ddca4dc658d465a37ab121f5800e1",
    masks: [
      [330, 174, 155, 51],
      [360, 783, 196, 54], [360, 843, 225, 48],
      [360, 1044, 91, 54], [360, 1105, 205, 50],
    ],
  }],
  ["roblox-templates.png", {
    sha256: "e756f0a50a8539b6742d64ef27760d538865e02f123c54e7c394e85996ae2447",
    masks: [],
  }],
  ["stanford.webp", {
    sha256: "be928724ef0bd8b060de317fc124c599c22f639ba0d3154d1abb3debeab9e578",
    masks: [],
  }],
]);
