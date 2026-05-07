import React from 'react'
import Link from 'next/link'

const Page = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Stop Overpaying For AI Tools</h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Audit your ChatGPT, Claude, Cursor, and Copilot subscriptions in under 2 minutes.
            Get personalized recommendations to save hundreds on your AI stack.
          </p>
          <Link href="/spend" className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300 inline-block">
            Run Free Audit
          </Link>
        </div>
      </section>

      {/* Supported Tools */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Supported AI Tools</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              'ChatGPT',
              'Claude',
              'Cursor',
              'Copilot',
              'Gemini',
              'OpenAI API',
              'Anthropic API'
            ].map((tool) => (
              <div key={tool} className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-blue-600 font-semibold text-sm">{tool.charAt(0)}</span>
                </div>
                <p className="text-sm font-medium text-gray-900">{tool}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Enter Your AI Stack</h3>
              <p className="text-gray-600">Tell us about your current AI tool subscriptions and usage.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Get Recommendations</h3>
              <p className="text-gray-600">Our AI analyzes your usage and suggests optimizations.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Save Money</h3>
              <p className="text-gray-600">Implement changes and start saving on your AI costs.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Example Savings */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Real Savings Examples</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg border border-blue-200">
              <div className="text-3xl font-bold text-blue-600 mb-2">$240/year</div>
              <p className="text-gray-700">Saved by switching from ChatGPT Team to Plus plan for a 2-person team.</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border border-green-200">
              <div className="text-3xl font-bold text-green-600 mb-2">$480/year</div>
              <p className="text-gray-700">Saved by consolidating Claude and ChatGPT usage into one tool.</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border border-purple-200">
              <div className="text-3xl font-bold text-purple-600 mb-2">$360/year</div>
              <p className="text-gray-700">Saved by downgrading Cursor Business to Pro for individual developer.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Audit Your AI Spending?</h2>
          <p className="text-xl mb-8 max-w-xl mx-auto">
            Join thousands of users who have optimized their AI tool costs with our free audit.
          </p>
          <Link href="/spend" className="bg-white text-blue-600 px-10 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition duration-300 inline-block">
            Start Your Free Audit
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">AI Spend Audit</h3>
              <p className="text-gray-400">Helping teams optimize their AI tool spending with data-driven insights.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Tools</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">ChatGPT</a></li>
                <li><a href="#" className="hover:text-white">Claude</a></li>
                <li><a href="#" className="hover:text-white">Cursor</a></li>
                <li><a href="#" className="hover:text-white">GitHub Copilot</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Blog</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white">Data Security</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2026 AI Spend Audit. All rights reserved. Not affiliated with any AI tool providers.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Page
