export default function SuccessPage({}) {
  return (
    <main style={{padding:20}}>
      <h1>Payment received — thank you!</h1>
      <p>Your payment was successful. We'll email order updates shortly.</p>
      <p>If you have any questions, email us at <a href={`mailto:${process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'support@example.com'}`}>{process.env.NEXT_PUBLIC_ADMIN_EMAIL || 'support@example.com'}</a>.</p>
    </main>
  );
}