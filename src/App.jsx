import React from 'react';

export default function App() {
  return (
    <div className="bg-[#fbf9f5] text-stone-900 antialiased selection:bg-[#4dff00] selection:text-stone-900">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-[#fbf9f5]/85 border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="serif text-2xl font-bold tracking-tight">Linked<span className="text-[#14b8a6]">Out</span></span>
          </div>
          <nav className="hidden md:flex items-center gap-10 text-sm font-medium text-stone-600">
            <a href="#services" className="hover:text-stone-900 transition">Services</a>
            <a href="#essay" className="hover:text-stone-900 transition">The Critique</a>
            <a href="#contact" className="hover:text-stone-900 transition">Contact</a>
          </nav>
          <a href="#contact" className="bg-stone-900 hover:bg-stone-800 text-[#4dff00] px-6 py-3 rounded-full font-semibold text-sm transition">Private Inquiry</a>
        </div>
      </header>

      <section className="relative pt-32 pb-24 overflow-hidden">
        <div className="max-w-5xl mx-auto px-8 text-center">
          <span className="inline-block text-xs uppercase tracking-widest font-semibold text-[#14b8a6] mb-6 px-4 py-1.5 rounded-full bg-[#14b8a6]/10">Refined Engineering</span>
          <h1 className="serif text-6xl md:text-8xl font-normal tracking-tight text-stone-950 mb-8 leading-[1.1]">
            Intelligence without the <span className="italic text-[#14b8a6]">network theatre.</span>
          </h1>
          <p className="text-xl text-stone-600 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            We curate elite technical systems for founders and enterprises who prioritize quiet excellence over algorithmic noise and hollow self-congratulation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-stone-900 text-white hover:bg-stone-800 px-8 py-4 rounded-full font-medium transition">Commission Systems</a>
            <a href="#services" className="bg-transparent border border-stone-300 hover:border-stone-400 text-stone-900 px-8 py-4 rounded-full font-medium transition">Our Expertise</a>
          </div>
        </div>
      </section>

      <section id="services" className="py-28 bg-white border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="max-w-xl mb-20">
            <span className="text-xs uppercase tracking-widest font-semibold text-stone-400 block mb-3">Disciplines</span>
            <h2 className="serif text-4xl md:text-5xl font-normal text-stone-950">Mastery in architecture, devoid of vanity.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="border-b border-stone-200 pb-12">
              <span className="serif text-3xl text-stone-300 font-light block mb-4">01</span>
              <h3 className="serif text-2xl font-bold text-stone-950 mb-3">Distributed Systems</h3>
              <p className="text-stone-600 font-light leading-relaxed">Fault-tolerant, globally scaled architectures engineered for extreme loads and zero downtime.</p>
            </div>
            <div className="border-b border-stone-200 pb-12">
              <span className="serif text-3xl text-stone-300 font-light block mb-4">02</span>
              <h3 className="serif text-2xl font-bold text-stone-950 mb-3">Cloud Edge Deployment</h3>
              <p className="text-stone-600 font-light leading-relaxed">Sub-millisecond latency execution pipelines deployed instantly across planetary edge nodes.</p>
            </div>
            <div className="border-b border-stone-200 pb-12">
              <span className="serif text-3xl text-stone-300 font-light block mb-4">03</span>
              <h3 className="serif text-2xl font-bold text-stone-950 mb-3">AI Model Synthesis</h3>
              <p className="text-stone-600 font-light leading-relaxed">Custom-trained neural networks optimized for high-speed inference without the buzzword bloat.</p>
            </div>
            <div className="border-b border-stone-200 pb-12">
              <span className="serif text-3xl text-stone-300 font-light block mb-4">04</span>
              <h3 className="serif text-2xl font-bold text-stone-950 mb-3">LinkedIn Hate</h3>
              <p className="text-stone-600 font-light leading-relaxed">Proprietary automation to filter out thought-leadership posts and keep your developers focused.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="essay" className="py-28 bg-[#fbf9f5]">
        <div className="max-w-3xl mx-auto px-8">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#14b8a6] block mb-4">Philosophical Position</span>
          <h2 className="serif text-4xl md:text-5xl font-normal text-stone-950 mb-8">The quiet dignity of written code.</h2>
          <p className="text-stone-700 font-light leading-relaxed mb-6 text-lg">
            True engineering requires solitude of thought. When an industry transforms into a marketplace of personal brand acquisition, the quality of infrastructure inevitably declines.
          </p>
          <p className="text-stone-700 font-light leading-relaxed mb-8 text-lg">
            At LinkedOut, we withdraw from the spectacle. We build robust systems that endure, serving clients who measure success in uptime and velocity rather than public applause.
          </p>
          <div className="p-6 bg-white border border-stone-200 rounded-2xl flex items-center gap-4">
            <div className="w-3 h-3 rounded-full bg-[#4dff00]"></div>
            <span className="text-sm text-stone-600 font-medium">Operating in deliberate isolation from professional social feeds.</span>
          </div>
        </div>
      </section>

      <section id="contact" className="py-28 bg-stone-950 text-white">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="serif text-5xl font-normal mb-6">Begin a confidential dialogue.</h2>
          <p className="text-stone-400 font-light mb-12 max-w-xl mx-auto">No connection requests. No endorsements. Just direct access to master architects.</p>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="bg-stone-900 border border-stone-800 p-8 rounded-2xl">
              <span className="text-xs uppercase tracking-widest text-stone-500 block mb-2 font-semibold">Direct Email</span>
              <a href="mailto:contact@nexusdynamics.io" className="text-white font-medium hover:text-[#14b8a6] transition text-lg">contact@nexusdynamics.io</a>
            </div>
            <div className="bg-stone-900 border border-stone-800 p-8 rounded-2xl">
              <span className="text-xs uppercase tracking-widest text-stone-500 block mb-2 font-semibold">Direct Line</span>
              <a href="tel:+14155552671" className="text-white font-medium hover:text-[#14b8a6] transition text-lg">+1 (415) 555-2671</a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#fbf9f5] border-t border-stone-200 py-12">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="serif font-bold text-stone-900 text-lg">LinkedOut</span>
          <p className="text-stone-500 text-sm font-light">© 2025 Nexus Dynamics. All rights reserved. Unapologetically anti-social.</p>
        </div>
      </footer>
    </div>
  );
}