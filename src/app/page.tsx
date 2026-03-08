import Hero from "@/components/landing/Hero";
import ExampleRoast from "@/components/landing/ExampleRoast";
import Benefits from "@/components/landing/Benefits";
import Pricing from "@/components/landing/Pricing";

export default function Home() {
  return (
    <main>
      <Hero />
      <ExampleRoast />
      <Benefits />
      <Pricing />

      <footer className="py-10 text-center text-gray-600 text-sm border-t border-white/5">
        <p>Website Roast AI &mdash; Built with Next.js and Claude API</p>
      </footer>
    </main>
  );
}
