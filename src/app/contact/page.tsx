export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Contact Us</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-6">
            Have questions about our products or services? We would love to hear from you.
          </p>
          <div className="space-y-4">
            <p className="flex items-center text-gray-700">
              <span className="font-bold w-24">Email:</span> info@overseasweb.com
            </p>
            <p className="flex items-center text-gray-700">
              <span className="font-bold w-24">Phone:</span> +1 (555) 123-4567
            </p>
            <p className="flex items-center text-gray-700">
              <span className="font-bold w-24">Address:</span> 123 Global Trade Center
            </p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Send us a Message</h2>
          {/* TODO: Implement contact form */}
          <p className="text-gray-500 italic">Contact form coming soon...</p>
        </div>
      </div>
    </div>
  )
}
