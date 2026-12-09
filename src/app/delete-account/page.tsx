import Link from 'next/link';

export const metadata = { title: 'Request account deletion | Vitals' };

export default function DeleteAccount() {
  return <main style={{ maxWidth: 680, margin: '0 auto', padding: '4rem 1.5rem', lineHeight: 1.65 }}>
    <Link href="/">Vitals home</Link>
    <h1>Delete your Vitals account</h1>
    <p>You can request deletion of your account and its associated data even if you have uninstalled Vitals.</p>
    <h2>Request deletion online</h2>
    <p>Enter the email you use for Vitals and confirm through your inbox. Access closes immediately after confirmation. Deletion is scheduled for 24 hours later. If another person relies on a record you manage alone, resolve its ownership first.</p>
    <p><a href="https://vitals.loamlyntech.com/delete-account">Start account deletion</a></p>
    <h2>Need help?</h2>
    <p>Email Vitals support from the address you use for Vitals. Use the subject Delete my Vitals account. Leave out passwords, verification codes and health records.</p>
    <p><a href="mailto:vitals.supportemail@gmail.com?subject=Delete%20my%20Vitals%20account">Email vitals.supportemail@gmail.com</a></p>
    <p>If you have lost access to that address, tell support so they can help verify ownership. If you manage a care record for someone else, ask support to explain how deletion affects that record and other people's access before proceeding.</p>
  </main>;
}
