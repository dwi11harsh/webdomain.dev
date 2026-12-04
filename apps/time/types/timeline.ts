/**
 * Milestone status indicating whether a topic has been completed in the course or is upcoming.
 * The UI renders this purely through color gradation and glow styling (no explicit text).
 */
export type MilestoneStatus = "covered" | "upcoming";

/**
 * Historical discoverer or scientist behind the discovery.
 */
export interface Discoverer {
  name: string;
  avatar?: string;
  role?: string;
  affiliation?: string;
  lifespan?: string;
}

/**
 * Additional media and contextual details revealed when hovering or inspecting a milestone.
 */
export interface MilestoneMedia {
  imageUrl?: string;
  caption?: string;
  formula?: string;
  keyInsight?: string;
}

/**
 * A discrete milestone/discovery point on the chronological course timeline.
 */
export interface TimelineMilestone {
  /** Unique milestone identifier */
  id: string;
  /** Numerical year used for exact relative chronological positioning */
  year: number;
  /** Optional formatted label (e.g., "1654 AD", "Late 1800s") */
  formattedYear?: string;
  /** Short concise text shown directly below the point on the timeline */
  label: string;
  /** Full title of the discovery or chapter */
  title: string;
  /** Individual(s) credited with the discovery */
  discoverer: Discoverer;
  /** Status indicating whether this lesson has been covered or is upcoming */
  status: MilestoneStatus;
  /** Concise summary shown in the hover preview card */
  summary: string;
  /** Comprehensive lesson context and notes */
  description?: string;
  /** Rich visual media, equation, or illustration */
  media?: MilestoneMedia;
  /** Historical significance or paradigm shift */
  significance?: string;
  /** Conceptual topic tags */
  tags?: string[];
  /** Optional external link or lesson route */
  actionUrl?: string;
}

/**
 * Full course dataset containing all historical discovery milestones.
 */
export interface CourseTimelineData {
  courseId: string;
  title: string;
  subtitle: string;
  description: string;
  subject: string;
  accentColor?: string;
  milestones: TimelineMilestone[];
}
