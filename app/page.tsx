'use client'

import { useState } from 'react'

export default function Home() {
  const [primaryKeyword, setPrimaryKeyword] = useState('')
  const [secondaryKeywords, setSecondaryKeywords] = useState('')
  const [contentOutline, setContentOutline] = useState('')
  const [generatedContent, setGeneratedContent] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!primaryKeyword || !contentOutline) {
      setError('Please provide at least a primary keyword and content outline')
      return
    }

    setLoading(true)
    setError('')
    setGeneratedContent('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          primaryKeyword,
          secondaryKeywords,
          contentOutline,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate content')
      }

      const data = await response.json()
      setGeneratedContent(data.content)
    } catch (err) {
      setError('Failed to generate content. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedContent)
    alert('Content copied to clipboard!')
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-3">
            Human-Written SEO Content Writer
          </h1>
          <p className="text-lg text-gray-700">
            Generate natural, trustworthy content that reads like a human expert wrote it
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">Content Requirements</h2>

            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Primary Keyword <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={primaryKeyword}
                  onChange={(e) => setPrimaryKeyword(e.target.value)}
                  placeholder="e.g., best running shoes for beginners"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Used naturally in title, H1, meta description, and intro
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Secondary Keywords
                </label>
                <textarea
                  value={secondaryKeywords}
                  onChange={(e) => setSecondaryKeywords(e.target.value)}
                  placeholder="running shoes for new runners, beginner-friendly footwear, comfortable running sneakers"
                  rows={3}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-xs text-gray-500 mt-1">
                  Separate with commas. Used only where contextually relevant
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Content Outline <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={contentOutline}
                  onChange={(e) => setContentOutline(e.target.value)}
                  placeholder="Introduction&#10;What Makes Good Running Shoes for Beginners?&#10;Top Features to Look For&#10;- Cushioning and support&#10;- Proper fit&#10;- Durability&#10;Common Mistakes to Avoid&#10;Conclusion"
                  rows={10}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                />
                <p className="text-xs text-gray-500 mt-1">
                  One section per line. Use indentation or dashes for subsections
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-md"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Generating Content...
                  </span>
                ) : (
                  'Generate SEO Content'
                )}
              </button>
            </div>
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">Generated Content</h2>
              {generatedContent && (
                <button
                  onClick={copyToClipboard}
                  className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition duration-200"
                >
                  Copy to Clipboard
                </button>
              )}
            </div>

            {!generatedContent && !loading && (
              <div className="flex items-center justify-center h-96 text-gray-400">
                <div className="text-center">
                  <svg className="mx-auto h-12 w-12 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p>Your generated content will appear here</p>
                </div>
              </div>
            )}

            {loading && (
              <div className="flex items-center justify-center h-96">
                <div className="text-center">
                  <svg className="animate-spin h-12 w-12 text-blue-600 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <p className="text-gray-600">Crafting your SEO content...</p>
                </div>
              </div>
            )}

            {generatedContent && (
              <div className="prose prose-sm max-w-none">
                <div className="bg-gray-50 rounded-lg p-6 whitespace-pre-wrap font-serif leading-relaxed">
                  {generatedContent}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Guidelines Section */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">Content Guidelines</h3>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">✅ What We Do</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Natural, conversational writing</li>
                <li>• Active voice, short sentences</li>
                <li>• Helpful examples and context</li>
                <li>• Smooth transitions</li>
                <li>• Reader-focused content</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">❌ What We Avoid</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Keyword stuffing</li>
                <li>• Robotic phrasing</li>
                <li>• Repetitive patterns</li>
                <li>• Generic filler text</li>
                <li>• Over-optimization</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-700 mb-2">🎯 SEO Integration</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Primary keyword used once</li>
                <li>• Natural keyword placement</li>
                <li>• Semantic variations preferred</li>
                <li>• Context over exact matches</li>
                <li>• Readability first, SEO second</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
