export default function BlogPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Latest News</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[1, 2, 3].map((post) => (
          <div key={post} className="bg-white rounded-lg shadow overflow-hidden">
            <div className="h-48 bg-gray-200 w-full"></div>
            <div className="p-6">
              <h2 className="text-xl font-bold mb-2">Blog Post Title {post}</h2>
              <p className="text-gray-600 mb-4">Short excerpt from the blog post...</p>
              <span className="text-blue-600 font-medium">Read More</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
