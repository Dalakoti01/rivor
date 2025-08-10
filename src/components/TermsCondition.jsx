export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Terms & Conditions</h1>
      <p className="mb-4">
        Welcome to <strong>Rivor</strong>. By accessing or using our website
        (<strong>www.rivor.com</strong>), you agree to be bound by the following Terms & Conditions.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">1. Use of the Website</h2>
      <p className="mb-4">
        You agree to use this website only for lawful purposes and in a way that does not infringe
        on the rights of others or restrict their use of the site.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">2. Product Information</h2>
      <p className="mb-4">
        We make every effort to display accurate product information, but we do not guarantee that
        all details (including colors, sizing, availability) are error-free.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">3. Orders & Payments</h2>
      <ul className="list-disc list-inside mb-4 space-y-1">
        <li>All orders are subject to acceptance and availability.</li>
        <li>We reserve the right to cancel or refuse any order at our discretion.</li>
        <li>Prices are listed in INR and may change without prior notice.</li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">4. Returns & Exchanges</h2>
      <p className="mb-4">
        Please refer to our <a href="/returns-exchanges" className="text-blue-500">Returns & Exchanges</a> page for information on
        returning products.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">5. Intellectual Property</h2>
      <p className="mb-4">
        All content on this site, including logos, images, and designs, is the property of Rivor
        and protected under copyright laws. You may not use or reproduce any content without
        permission.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">6. Limitation of Liability</h2>
      <p className="mb-4">
        Rivor is not liable for any indirect or consequential loss or damage arising from your use
        of this website or our products.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-2">7. Governing Law</h2>
      <p className="mb-4">
        These terms are governed by the laws of India. Any disputes shall be subject to the
        jurisdiction of the courts in Mumbai, Maharashtra.
      </p>

      <p className="text-sm text-gray-400">Last updated: August 7, 2025</p>
    </div>
  )
}
