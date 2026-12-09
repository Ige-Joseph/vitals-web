export const metadata = { title: "Vitals privacy policy" };

export default function PolicyPage() {
  return <main style={{ maxWidth: 720, margin: "0 auto", padding: "3rem 1.5rem", lineHeight: 1.7 }}>
    <a href="/">Vitals home</a><h1>Vitals privacy policy</h1>
    <section><h2>Who handles your information</h2><p>Loamlyn Technologies Limited publishes Vitals. For privacy questions, corrections, access requests or help deleting your information, contact vitals.supportemail@gmail.com. Please keep passwords, verification codes and medical details out of support emails.</p></section>
    <section><h2>What you enter</h2><p>Vitals uses your account email, profile and sign-in information to identify you. Depending on the features you use, it processes medicines, appointment dates, symptoms, pregnancy and baby records, mood entries, reminders and shared-care invitations. Google sign-in supplies account identity information when you choose it.</p></section>
    <section><h2>Optional features and service providers</h2><p>Your phone notification identifier helps deliver reminders. Email providers deliver account messages and optional reminders. When you submit text, a medicine photo or a recording to an AI feature, Vitals sends the relevant input to providers that process it to produce guidance, identify packaging or transcribe speech. Avoid including another person in a photo or recording. Your device lets you withdraw camera, microphone and notification permissions.</p></section>
    <section><h2>Family and shared records</h2><p>Enter information about someone else only when you have authority to do so. A parent or authorized caregiver should manage a child&rsquo;s record. Invited people can view or manage a shared record according to their access. Consider who can see a record before adding sensitive details.</p></section>
    <section><h2>Keeping and deleting information</h2><p>Vitals uses its hosting and storage providers to maintain care records while the account is in use. You can request deletion from Profile or the public deletion page. Confirming closes account access and schedules erasure after 24 hours. Records belonging to other people remain with them. Billing records and the history of access to shared records may survive deletion. Deletion from the live service does not instantly remove older backup copies.</p></section>
    <section><h2>Your choices</h2><p>You can edit profile details, manage reminder settings and contact us to request a copy, correction or deletion of personal information or raise a concern. We may need to verify your identity before acting.</p></section>
    <nav><a href="/privacy">Privacy</a> &middot; <a href="/terms">Terms</a> &middot; <a href="/delete-account">Delete account</a></nav>
  </main>;
}
