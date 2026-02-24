import Link from "next/link";
import { ArrowRight, Globe, ShieldCheck, Truck } from "lucide-react";
import AdUnit from "@/components/ui/AdUnit";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Connect Your Business to the World
              </h1>
              <p className="text-xl text-blue-100 mb-8">
                Premium products, reliable shipping, and dedicated support for international trade partners.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/products"
                  className="bg-white text-blue-600 px-8 py-3 rounded-md font-semibold text-lg hover:bg-gray-100 transition-colors text-center"
                >
                  Browse Products
                </Link>
                <Link
                  href="/contact"
                  className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-md font-semibold text-lg hover:bg-white/10 transition-colors text-center"
                >
                  Contact Sales
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative h-96 w-full rounded-lg overflow-hidden shadow-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              {/* Placeholder for Hero Image */}
              <div className="text-center p-8">
                <Globe className="h-32 w-32 mx-auto text-blue-200 opacity-80 mb-4" />
                <p className="text-blue-100 text-lg">Global Logistics Network</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive solutions to make international trade simple and secure.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Globe className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Global Reach</h3>
              <p className="text-gray-600">
                Extensive network covering major markets across Asia, Europe, and the Americas.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <ShieldCheck className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Guarantee</h3>
              <p className="text-gray-600">
                Rigorous quality control processes ensuring every product meets international standards.
              </p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-6">
                <Truck className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fast Shipping</h3>
              <p className="text-gray-600">
                Optimized logistics solutions for timely delivery to your warehouse or doorstep.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advertisement Section */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
          <AdUnit slotId="1234567890" />
        </div>
      </section>

      {/* Featured Products Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Products</h2>
              <p className="text-gray-600">Discover our best-selling items.</p>
            </div>
            <Link 
              href="/products" 
              className="hidden sm:flex items-center text-blue-600 font-semibold hover:text-blue-700"
            >
              View All <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-w-1 aspect-h-1 bg-gray-200 h-64 w-full object-center object-cover group-hover:opacity-75 flex items-center justify-center">
                  <span className="text-gray-400">Product Image</span>
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium text-gray-900">
                    <Link href={`/products/${item}`}>
                      <span aria-hidden="true" className="absolute inset-0" />
                      Premium Product {item}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">Category Name</p>
                  <p className="mt-2 text-lg font-bold text-blue-600">$99.00</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center sm:hidden">
            <Link 
              href="/products" 
              className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700"
            >
              View All <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
