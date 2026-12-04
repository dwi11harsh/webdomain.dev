import { TimelineMilestone } from "@/types";

export const getTimelineLayout = (milestones: TimelineMilestone[]) => {
  if (milestones.length === 0) {
    return {
      yPositions: [],
      totalTrackHeight: 0,
      frontierIndex: -1,
    };
  }

  const positions: number[] = [];
  const minGap = 135;
  const pixelsPerYear = 4.2;
  const maxAdditionalGap = 260;

  let currentY = 40;
  positions.push(currentY);

  for (let i = 1; i < milestones.length; i++) {
    const prev = milestones[i - 1];
    const curr = milestones[i];

    if (prev && curr) {
      const deltaYears = Math.max(0, curr.year - prev.year);
      const gap =
        minGap + Math.min(maxAdditionalGap, deltaYears * pixelsPerYear);
      currentY += Math.round(gap);
    }
    positions.push(currentY);
  }

  const trackHeight = currentY + 120;

  let fIndex = -1;
  for (let i = 0; i < milestones.length; i++) {
    if (milestones[i]?.status === "covered") {
      fIndex = i;
    }
  }

  return {
    yPositions: positions,
    totalTrackHeight: trackHeight,
    frontierIndex: fIndex,
  };
};
