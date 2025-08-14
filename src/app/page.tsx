import ToolInterface from '@/components/ToolInterface';
import { TOOL_CONFIG } from '@/config/tool-config';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-white py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {TOOL_CONFIG.tagline}
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            {TOOL_CONFIG.description}
          </p>
        </div>
      </section>

      {/* Tool Interface */}
      <section className="py-12">
        <ToolInterface />
      </section>

      {/* Examples Section */}
      {TOOL_CONFIG.examples.length > 0 && (
        <section className="bg-white py-12 px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8">
              See It In Action
            </h3>
            {TOOL_CONFIG.examples.map((example, idx) => (
              <div key={idx} className="mb-8 p-6 bg-gray-50 rounded-lg">
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Input:</h4>
                  <p className="text-gray-600 italic">{example.input}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Results:</h4>
                  <div className="space-y-2">
                    {example.outputs.map((output, i) => (
                      <div key={i} className="p-3 bg-white rounded border border-gray-200">
                        <span className="text-sm text-gray-500">Option {i + 1}:</span>
                        <p className="text-gray-800 mt-1">{output}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-indigo-600 py-12 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-4">
            Ready to {TOOL_CONFIG.tagline}?
          </h3>
          <p className="text-xl text-indigo-100 mb-8">
            Get started with {TOOL_CONFIG.freeUses} free uses, 
            then unlock unlimited access for just ${TOOL_CONFIG.price}.
          </p>
          <a
            href="#tool"
            className="inline-block px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-gray-100 transition"
          >
            Try It Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p>&copy; 2024 {TOOL_CONFIG.name}. All rights reserved.</p>
          <p className="mt-2 text-sm">
            Built with the AI Tool Template
          </p>
        </div>
      </footer>
    </main>
  );
}