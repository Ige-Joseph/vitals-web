import Link from 'next/link';
import { Brand } from '@/components/Brand';
import { Button } from '@/components/ui';

export const metadata = { title: 'Request account deletion | Vitals' };

export default function DeleteAccount() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: 'clamp(1.5rem, 6vw, 4rem) 1rem', lineHeight: 1.65 }}>
      <Link href="/" aria-label="Vitals home"><Brand /></Link>
      <section style={{ marginTop: 24, padding: 'clamp(1.25rem, 5vw, 2.75rem)', borderRadius: 24, border: '1px solid var(--outline-variant)', background: 'var(--surface-container-lowest)' }}>
        <h1 style={{ fontSize: 'clamp(1.75rem, 6vw, 2.75rem)', lineHeight: 1.15, margin: '0 0 1rem' }}>Delete your Vitals account</h1>
        <p>You can request deletion of your account and its associated data even if you have uninstalled Vitals.</p>
        <ol style={{ display: 'grid', gap: 8, paddingLeft: '1.4rem', marginBlock: '1.25rem' }}>
          <li>Enter the email address you use for Vitals.</li>
          <li>Open the link in your inbox and confirm your request.</li>
          <li>Access closes immediately. Deletion is scheduled for 24 hours later.</li>
        </ol>
        <Button href="https://vitals.loamlyntech.com/delete-account">Start account deletion</Button>
        <p style={{ marginTop: '1.25rem' }}>If you are the only person managing a dependent's record, resolve its ownership before confirming.</p>
      </section>
      <section style={{ marginTop: 24, padding: '1.25rem', background: 'var(--surface-container-low)', borderRadius: 16 }}>
        <h2 style={{ fontSize: '1.125rem', margin: '0 0 .5rem' }}>Need help?</h2>
        <p>If you lost access to your email or need help with a shared care record, contact Vitals support. Keep passwords, verification codes and health records out of your email.</p>
        <a style={{ color: 'var(--primary)', textDecoration: 'underline', overflowWrap: 'anywhere' }} href="mailto:vitals.supportemail@gmail.com?subject=Delete%20my%20Vitals%20account">vitals.supportemail@gmail.com</a>
      </section>
      <p style={{ marginTop: 20 }}><Link href="/privacy">Privacy policy</Link></p>
    </main>
  );
}
