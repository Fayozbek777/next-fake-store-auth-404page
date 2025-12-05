import { ArrowRight, Sparkles, Zap, TrendingUp } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Modern Design",
      description: "Clean, minimalist interface with focus on user experience",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Lightning Fast",
      description: "Optimized for performance and instant loading",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Scalable",
      description: "Built to grow with your needs and traffic",
    },
  ];

  const stats = [
    { number: "99.9%", label: "Uptime" },
    { number: "500ms", label: "Response Time" },
    { number: "10K+", label: "Active Users" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-[var(--foreground)]/5 border border-[var(--foreground)]/10 mb-8">
            <span className="text-sm font-medium">Version 2025.1 Released</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
            Building the future,
            <span className="block mt-2">one pixel at a time</span>
          </h1>

          <p className="text-xl md:text-2xl opacity-80 max-w-3xl mx-auto mb-10 leading-relaxed">
            A modern platform designed for creators, innovators, and
            visionaries. Experience the next generation of digital solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <button className="px-8 py-4 bg-[var(--foreground)] text-[var(--background)] font-semibold rounded-lg text-lg hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-transparent text-[var(--foreground)] font-semibold rounded-lg text-lg border-2 border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300">
              Watch Demo
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold mb-2">
                  {stat.number}
                </div>
                <div className="opacity-70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 bg-[var(--foreground)]/5">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            Why Choose Us
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-[var(--background)] border border-[var(--foreground)]/10 hover:border-[var(--foreground)]/30 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-[var(--foreground)] text-[var(--background)] rounded-lg mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="opacity-80 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">
              Ready to transform your digital experience?
            </h2>
            <p className="text-xl opacity-80 mb-10">
              Join thousands of satisfied users who have already made the
              switch.
            </p>
            <button className="group px-10 py-4 bg-[var(--foreground)] text-[var(--background)] font-semibold rounded-full text-lg hover:opacity-90 transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center">
              Get Started Today
              <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </section>
      <footer className="py-12 border-t border-[var(--foreground)]/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-6 md:mb-0">
              <div className="w-8 h-8 bg-[var(--foreground)] rounded-lg"></div>
              <span className="text-xl font-bold">ModernSite</span>
            </div>

            <div className="flex space-x-6 mb-6 md:mb-0">
              <a
                href="#"
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                Twitter
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                LinkedIn
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                GitHub
              </a>
              <a
                href="#"
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                Discord
              </a>
            </div>

            <div className="text-sm opacity-60">
              © {new Date().getFullYear()} ModernSite. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
