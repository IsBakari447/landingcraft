'use client';

export default function BillingPage() {
  async function startCheckout() {
    const res = await fetch('/api/stripe/checkout', { method: 'POST' });
    const { url } = await res.json();
    window.location.href = url;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-10">
      <h1 className="text-3xl font-bold mb-4">Abonnement Pro</h1>
      <p className="mb-6">Débloque des pages illimitées et des templates premium.</p>

      <button
        onClick={startCheckout}
        className="bg-green-600 px-6 py-3 rounded-lg"
      >
        Passer au plan Pro
      </button>
    </div>
  );
}