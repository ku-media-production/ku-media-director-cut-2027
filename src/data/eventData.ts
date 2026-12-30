import contactJson from "./contact.json";
import eventJson from "./event.json";
import faqJson from "./faq.json";
import scheduleJson from "./schedule.json";

export type ActivityType = "talk" | "screening" | "performance" | "break" | "special";

export interface EventConfig {
  titleEn: string;
  titleTh: string;
  year: string;
  yearBe: string;
  organizerTh: string;
  organizerEn: string;
  dateRangeTh: string;
  dateRangeEn: string;
  timeRange: string;
  venueTh: string;
  venueEn: string;
  venueMapUrl: string;
  eventStartIso: string;
  registrationUrl: string;
  registrationStatusLabel: string;
  registrationNote: string;
}

export interface RationaleObjective {
  reel: string;
  tag: string;
  text: string;
}

export interface RationaleContent {
  sectionCode: string;
  handwrittenNote: string;
  heading: string;
  rationale: string;
  objectives: RationaleObjective[];
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  subtitle?: string;
  speaker?: string;
  type: ActivityType;
  highlight?: boolean;
}

export interface ScheduleDay {
  id: "day1" | "day2";
  dayLabel: string;
  reelCode: string;
  dateThai: string;
  dateShort: string;
  venue: string;
  themeNote: string;
  items: ScheduleItem[];
}

export interface ScheduleConfig {
  isBlurred: boolean;
  blurLabel: string;
  blurNote: string;
  days: ScheduleDay[];
}

export interface FaqItem {
  id: string;
  number: string;
  question: string;
  answer: string;
  tag: string;
}

export interface SocialLink {
  id: string;
  platform: "Facebook" | "Instagram" | "TikTok";
  handle: string;
  url: string;
  description: string;
}

export interface PartnerBadge {
  name: string;
  role: string;
  logoSrc?: string;
}

export const EVENT_CONFIG: EventConfig = eventJson.event;
export const RATIONALE_CONTENT: RationaleContent = eventJson.rationale;
export const PARTNER_BADGES: PartnerBadge[] = eventJson.partners;
export const SCHEDULE_CONFIG: ScheduleConfig = scheduleJson as ScheduleConfig;
export const SCHEDULE_DAYS: ScheduleDay[] = SCHEDULE_CONFIG.days;
export const FAQ_ITEMS: FaqItem[] = faqJson;
export const SOCIAL_LINKS: SocialLink[] = contactJson as SocialLink[];

export const ACTIVITY_TYPE_META: Record<
  ActivityType,
  { label: string; shortLabel: string; badgeClass: string }
> = {
  talk: {
    label: "เวทีเสวนา",
    shortLabel: "TALK",
    badgeClass: "border-crimson-500/50 bg-crimson-600/20 text-crimson-300",
  },
  screening: {
    label: "รับชมเนื้อหา / ภาพยนตร์",
    shortLabel: "SCREENING",
    badgeClass: "border-white/30 bg-white/10 text-white",
  },
  performance: {
    label: "การแสดงสด",
    shortLabel: "LIVE SHOW",
    badgeClass: "border-amber-400/40 bg-amber-500/15 text-amber-200",
  },
  special: {
    label: "พิธีการ & ลงทะเบียน",
    shortLabel: "EVENT",
    badgeClass: "border-zinc-700 bg-zinc-900/90 text-zinc-300",
  },
  break: {
    label: "พักเบรก",
    shortLabel: "INTERMISSION",
    badgeClass: "border-zinc-800 bg-zinc-950 text-zinc-500",
  },
};
