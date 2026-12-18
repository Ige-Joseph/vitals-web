/** Public, product-checked Vitals marketing content. */

export const APP_URL = 'https://vitals.loamlyntech.com/';
export const APP_STORE_URL = process.env.NEXT_PUBLIC_APP_STORE_URL ?? '';
export const PLAY_STORE_URL = process.env.NEXT_PUBLIC_PLAY_STORE_URL ?? '';
export const WAITLIST_ENDPOINT = process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT ?? '';
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '';

export const nav = [
  { label: 'Features', href: '#product' },
  { label: 'Care journeys', href: '#mother-baby' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const hero = {
  eyebrow: 'A health app for everyday care',
  title: 'Your health, with a little more in order.',
  body: 'Keep medicines, appointments, symptom notes and mood entries together. Use Vitals for your own care, a pregnancy journey, or the people whose care you help manage.',
  primary: { label: 'Open Vitals', href: APP_URL },
  secondary: { label: 'See how it works', href: '#about' },
  note: 'Use Vitals in your browser today. Free features are available; some extras are Premium.',
};

export const explainer = {
  eyebrow: 'A health app that keeps things together',
  title: 'Your health story, easier to keep track of.',
  body: 'Vitals gives you one place to record medicines and doses, appointments, symptom notes and mood. Follow a pregnancy and baby care journey, or manage a record for someone who depends on your care. Use it in your browser today; the Android app is in private testing.',
  facts: [
    { icon: 'person', label: 'Your health', value: 'Medicines, doses, symptom notes and appointments' },
    { icon: 'pregnant_woman', label: 'Mother & Baby', value: 'Pregnancy timeline, mood and baby care' },
    { icon: 'family_restroom', label: 'Family care', value: 'Manage a record or connect with an adult' },
    { icon: 'devices', label: 'Use it today', value: 'Open Vitals in your phone or computer browser' },
  ],
} as const;

export const everydayFeatures = [
  { icon: 'medication', title: 'Medicines and dose records', body: 'Keep a schedule, get reminders, and record doses as taken, skipped or missed.' },
  { icon: 'calendar_month', title: 'Appointments that stay in view', body: 'Add a visit and choose when Vitals should remind you ahead of it.' },
  { icon: 'monitor_heart', title: 'Symptom and mood history', body: 'Review symptom notes and mood entries.' },
] as const;

export const smartTools = [
  {
    icon: 'psychology', title: 'Symptom journal',
    body: 'Keep a dated note of changes to discuss with a clinician. Explore general topics separately.',
  },
  {
    icon: 'biotech', title: 'Medicine information',
    body: 'Browse the NHS medicines directory by name. No photo or personal details are needed.',
  },
] as const;

export const steps = [
  { n: '1', title: 'Choose a record', body: 'Use your own, create a managed record, or accept an adult\'s invitation to connect.' },
  { n: '2', title: 'Add what matters', body: 'Keep medicines, appointments, symptoms and care milestones together.' },
  { n: '3', title: 'Come back when you need it', body: 'Review your record, get reminders, and bring a Premium health summary to a visit.' },
] as const;

export const showcase = [
  { id: 'dashboard', title: 'A clear view of today', body: 'See your upcoming care tasks and recent activity in one place.', image: '/images/screens/dashboard.webp', alt: 'Vitals dashboard showing demo care tasks and activity.', ratio: '9 / 7' },
  { id: 'appointments', title: 'Appointments and reminders', body: 'Keep upcoming visits in view and choose when Vitals should remind you.', image: '/images/screens/appointments.webp', alt: 'Vitals appointments screen showing a scheduled demo check-in.', ratio: '16 / 10' },
  { id: 'summary', title: 'A health summary for your next visit', body: 'Generate a PDF of recorded health information for a date range you choose. Included with Premium.', image: '/images/screens/health-summary-premium.webp', alt: 'Vitals Premium health summary feature and its access gate.', ratio: '16 / 10' },
] as const;

export const pregnancy = {
  eyebrow: 'Mother & Baby', title: 'A journey with room for every next step.',
  body: 'Set up a pregnancy timeline from a date or current week, record mood, and continue into a baby profile with vaccination milestones and reminders.',
  image: '/images/story/pregnancy-journey.webp', alt: 'A pregnant woman resting a hand on her belly.',
  screenshot: '/images/screens/pregnancy-timeline.webp', screenshotAlt: 'Vitals Mother & Baby pregnancy timeline with demo information.', ratio: '17 / 18',
  babyScreenshot: '/images/screens/baby-profile.webp', babyScreenshotAlt: 'Vitals baby profile with an invented demo vaccination timeline.', babyRatio: '17 / 20',
};

export const familyCare = {
  eyebrow: 'Family & connected care', title: 'Care for someone, or stay connected to their record.',
  body: 'Managed records are for people whose care you organise when they do not have a Vitals account of their own. Connected adults have their own account and choose to share access with you by invitation.',
  image: '/images/story/family-at-home.webp', alt: 'A family sitting together at home.',
  screenshot: '/images/screens/family-invitation.webp', screenshotAlt: 'Vitals invitation screen for sharing access to a managed demo record.', ratio: '4 / 5',
};

export const premium = {
  title: 'More room for the care you manage.',
  body: 'Vitals has free features for your own health record. Premium includes downloadable health summaries and additional capacity for family records and connections.',
  screenshot: '/images/screens/health-summary-premium.webp', screenshotAlt: 'Vitals Health Summary feature gate explaining the Premium PDF summary.',
  note: 'The app shows current Premium details and availability. No pricing or limits are published here.',
};

export const trust = [
  { icon: 'lock', title: 'You manage access', body: 'Sharing starts with an invitation. You can manage a connection or remove access to your own record.' },
  { icon: 'history', title: 'Your entries stay in context', body: 'Vitals keeps the information you record together so it is easier to review and find.' },
  { icon: 'draft', title: 'You choose what to record', body: 'Leave names, contact details and ID numbers out of symptom notes. Anyone with access to the record can read them.' },
] as const;

export const disclaimer = 'Vitals does not diagnose or treat medical conditions. Ask a healthcare professional for personal advice.';

export const faq = [
  { q: 'What is Vitals?', a: 'Vitals is a health app for organising medicines, dose records, appointments, symptom notes and care information. Use it in your browser today.' },
  { q: 'Who is Vitals for?', a: 'Vitals is designed for adults managing their own care or helping a family member. Parents and authorised caregivers can keep records for children.' },
  { q: 'What can I use it for?', a: 'Medicine and dose records, reminders, appointments, symptom notes, medicine information, mood entries, pregnancy and baby care, and family records.' },
  { q: 'Who can read my symptom notes?', a: 'People who have access to the selected care record can read its notes. Check the record before saving. Vitals does not monitor notes for emergencies or send them to AI for assessment.' },
  { q: 'Is Vitals free?', a: 'Vitals has free features for your own health record. Premium includes the downloadable health summary and additional capacity for family records and connections. New Premium subscriptions are paused.' },
  { q: 'Does Vitals replace a doctor or pharmacist?', a: 'No. Vitals offers general education only. Ask a healthcare professional for personal advice.' },
  { q: 'Can I use Vitals today?', a: 'Yes. Open Vitals in a browser on your phone or computer. You can also add it to your phone’s home screen for quick access.' },
  { q: 'Is the Android or iOS app available?', a: 'Android is in private testing with invited users. There is no public download yet. On Android or iPhone, you can open the web app and add it to your home screen.' },
  { q: 'How does family access work?', a: 'You can manage a record for someone without their own Vitals account. Adults with their own account can invite you to connect to their record.' },
] as const;

export const mobile = {
  title: 'Use Vitals in your browser today.',
  body: 'Use Vitals in a browser on your phone or computer. The Android app is in private testing.',
  note: 'Public downloads are not yet available.',
};

export const waitlist = {
  title: 'Hear when the Android app is ready.',
  body: 'Leave an email and we will send one update when the mobile app is available.',
  success: { title: 'You are on the list.', body: 'We will email you when the app is ready. You can keep using Vitals in your browser in the meantime.' },
};

export const contact = {
  title: 'Put your health information in one place.',
  body: 'Open Vitals in your browser and start with the health details you want to keep close.',
};
