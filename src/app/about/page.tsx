export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">About Us</h1>
      <div className="prose max-w-none">
        <p className="text-lg text-gray-600 mb-6">
          We are a leading international trade company dedicated to connecting global businesses.
        </p>
        <div className="bg-gray-50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <p className="text-gray-600">
            To provide high-quality products and seamless logistics solutions for our partners worldwide.
          </p>
        </div>
      </div>
    </div>
  )
}
