export default function ExampleRoast() {
  return (
    <section className="py-20 px-4 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-center mb-12">
        Example Roast
      </h2>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
        <div className="flex items-center gap-2 mb-6">
          <span className="text-2xl">&#x1F525;</span>
          <h3 className="text-xl font-semibold text-orange-400">
            Website Roast — example-startup.com
          </h3>
        </div>

        <div className="space-y-4 text-gray-300">
          <div>
            <span className="font-semibold text-white">Biggest Mistake:</span>{" "}
            Your hero section says &quot;Welcome to our website&quot; — that
            tells visitors absolutely nothing about what you do. You have 3
            seconds to hook them, and you wasted it on a greeting.
          </div>
          <div>
            <span className="font-semibold text-white">
              Worst Conversion Issue:
            </span>{" "}
            There is no CTA above the fold. Users have to scroll past 4 sections
            of text before they find a button. By then, 73% have already left.
          </div>
          <div>
            <span className="font-semibold text-white">
              SEO Opportunity:
            </span>{" "}
            Your page title is &quot;Home&quot; and you have zero meta
            description. Google literally doesn&apos;t know what your site is
            about.
          </div>
          <div>
            <span className="font-semibold text-white">Quick Fix:</span>{" "}
            Replace your headline with a clear value proposition and add a
            &quot;Get Started&quot; button above the fold. This alone could
            increase conversions by 30%.
          </div>
        </div>

        <div className="mt-6 flex gap-4 text-sm">
          <div className="flex items-center gap-2 bg-red-500/10 text-red-400 px-3 py-1.5 rounded-full border border-red-500/20">
            SEO: 23/100
          </div>
          <div className="flex items-center gap-2 bg-orange-500/10 text-orange-400 px-3 py-1.5 rounded-full border border-orange-500/20">
            Conversion: 18/100
          </div>
          <div className="flex items-center gap-2 bg-yellow-500/10 text-yellow-400 px-3 py-1.5 rounded-full border border-yellow-500/20">
            UX: 41/100
          </div>
        </div>
      </div>
    </section>
  );
}
