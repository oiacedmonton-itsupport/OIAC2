import type { AnnouncementInput } from '../db';

// Shipped with the site so it shows even when Supabase is unavailable. It appears
// above the active admin announcement and hides itself at `until`.
// `badge` is the event type, shown as a pill under the title.
export type BannerAnnouncement = AnnouncementInput & { badge?: string };

const bundled: { until: string; announcement: BannerAnnouncement } = {
  until: '2027-01-23T21:00:00-06:00',
  announcement: {
    title: 'Is the Human Soul Obsolete?',
    badge: 'Mosque Open House',
    description:
      'A fascinating conversation about Islam, AI, and the future of the human soul. Part of the 15th Annual United Islam Awareness Week. Everyone is welcome, so bring your non-Muslim friends, colleagues and neighbours.',
    eventDate: '2027-01-23',
    eventTime: '6:00 PM – 9:00 PM',
    venue: 'Omar Ibn Al Khattab Centre, 4115 91 St SW, Edmonton',
    posterImageUrl: '/images/events/mosque-open-house-2027-01-23.jpeg',
    linkUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLScDUqMpxxHxqR_NqwWmAcsKtlZpqJIgCLD88qI2eNlKibA3_A/viewform',
    linkLabel: 'RSVP',
    link2Url: '/images/events/mosque-open-house-2027-01-23.jpeg',
    link2Label: 'View Poster',
    isActive: true,
  },
};

export function getBundledAnnouncement(now = new Date()): BannerAnnouncement | null {
  return now < new Date(bundled.until) ? bundled.announcement : null;
}
