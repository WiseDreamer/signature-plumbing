import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { 
  Phone, 
  Clock, 
  MapPin, 
  Star, 
  ChevronRight, 
  Droplets, 
  Flame, 
  Wrench, 
  ShieldCheck, 
  CheckCircle2, 
  Menu, 
  X,
  Filter,
  Thermometer
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

/**
  ========================================
  WEBSITE VALUATION — Signature Plumbing & Heating
  ========================================
  Base Design & Development:     R 8,500
  Mobile Responsiveness:         R 3,000
  Reviews Integration:           R 1,500
  Contact Form + Maps Embed:     R 2,000
  SEO Structure:                 R 2,500
  Animations & UX Polish:        R 2,500
  ----------------------------------------
  TOTAL ESTIMATED VALUE:         R 20,000
  ========================================
*/

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sendMessage = useMutation(api.messages.sendMessage);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success">("idle");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus("sending");
    const formData = new FormData(e.currentTarget);
    await sendMessage({
      name: formData.get("name") as string,
      phone: formData.get("phone") as string,
      service: formData.get("service") as string,
      message: formData.get("message") as string,
    });
    setFormStatus("success");
    setTimeout(() => setFormStatus("idle"), 5000);
    (e.target as HTMLFormElement).reset();
  };

  const services = [
    {
      title: "Emergency Callouts",
      desc: "24/7 rapid response for bursts, leaks, and urgent plumbing failures.",
      icon: <Clock className="w-8 h-8" />,
    },
    {
      title: "Geyser Installation",
      desc: "Standard and small 10L units installed with precision and safety.",
      icon: <Flame className="w-8 h-8" />,
    },
    {
      title: "Solar Geysers",
      desc: "Eco-friendly water heating solutions tailored for South African homes.",
      icon: <Thermometer className="w-8 h-8" />,
    },
    {
      title: "Pipe & Drain Repair",
      desc: "Expert sink, drain, and supply line installation and maintenance.",
      icon: <Droplets className="w-8 h-8" />,
    },
    {
      title: "Water Filters",
      desc: "Professional 3-stage water filter installation for clean, safe water.",
      icon: <Filter className="w-8 h-8" />,
    },
    {
      title: "Faucet & Fixture Repair",
      desc: "Leaky faucets and broken fixtures repaired or replaced efficiently.",
      icon: <Wrench className="w-8 h-8" />,
    },
  ];

  const reviews = [
    {
      name: "vuvu nyangwa",
      text: "Incredibly grateful for the prompt and professional service during a recent plumbing emergency. The team responded quickly—arriving within a short period of time after my call.",
    },
    {
      name: "Maxwell K",
      text: "Sent two guys who were both very professional and easy to work with. Provided a free quote and came in under the price they quoted. Great work.",
    },
    {
      name: "Mahlako Choenyana",
      text: "Very professional and quality work. Contracted them for several projects — sink and drain pipes, a 10L geyser, and a 3-stage filter.",
    },
    {
      name: "Thobile Dlamini",
      text: "They responded promptly and the work was done efficiently.",
    },
    {
      name: "Gift Plumbers",
      text: "They were great, arriving on time. Despite it raining, the work was clean and professional. Would recommend.",
    },
    {
      name: "skhethokuhle Ngwenya",
      text: "Excellent service. Our technician, Given, was very nice. He called ahead of time to let us know he was on his way.",
    },
  ];

  const whyUs = [
    {
      title: "Fast Response",
      desc: "We understand that plumbing issues can't wait. Our team is usually on-site within an hour.",
      icon: <Clock className="w-6 h-6" />,
    },
    {
      title: "Transparent Pricing",
      desc: "Free quotes with no hidden fees. We often come in under our initial estimate.",
      icon: <ShieldCheck className="w-6 h-6" />,
    },
    {
      title: "Professional Team",
      desc: "Skilled, knowledgeable, and friendly technicians like Given who respect your home.",
      icon: <CheckCircle2 className="w-6 h-6" />,
    },
    {
      title: "24/7 Availability",
      desc: "Day or night, rain or shine, we are ready to handle your plumbing emergencies.",
      icon: <Star className="w-6 h-6" />,
    },
  ];

  return (
    <div className="font-['Inter'] text-[#0A1628] bg-white">
      {/* Navbar */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? "bg-white/90 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-[#FF6B00] p-1.5 rounded-lg text-white">
              <Wrench size={24} />
            </div>
            <span className={`font-['Poppins'] font-bold text-xl tracking-tight ${scrolled ? "text-[#0A1628]" : "text-white"}`}>
              Signature <span className="text-[#FF6B00]">Plumbing</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Home", "Services", "Why Us", "Reviews", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className={`font-medium transition-colors hover:text-[#FF6B00] ${scrolled ? "text-[#0A1628]" : "text-white"}`}
              >
                {item}
              </a>
            ))}
            <a 
              href="tel:0611679944"
              className="bg-[#FF6B00] hover:bg-[#E56000] text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              <Phone size={18} />
              061 167 9944
            </a>
          </div>

          <button 
            className={`md:hidden ${scrolled ? "text-[#0A1628]" : "text-white"}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              {["Home", "Services", "Why Us", "Reviews", "Contact"].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase().replace(" ", "-")}`}
                  className="text-2xl font-bold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a 
                href="tel:0611679944"
                className="bg-[#FF6B00] text-white py-4 rounded-xl text-xl font-bold flex items-center justify-center gap-2"
              >
                <Phone size={24} />
                061 167 9944
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="home" className="relative h-screen flex items-center pt-20 overflow-hidden">
        {/* Background Image Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1628] via-[#0A1628]/80 to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Plumbing Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-6 relative z-20">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/30 text-[#FF6B00] px-4 py-2 rounded-full font-bold mb-6 backdrop-blur-sm">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#FF6B00]"></span>
              </span>
              Available 24/7 for Emergencies
            </div>
            <h1 className="font-['Poppins'] text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              Johannesburg's Trusted <br /> 
              <span className="text-[#FF6B00]">Plumbing & Heating</span> Experts
            </h1>
            <p className="text-xl text-gray-300 mb-10 max-w-xl">
              Professional, prompt, and transparent plumbing services for your home or business. Quality guaranteed with over 5 years of excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#contact" 
                className="bg-[#FF6B00] hover:bg-[#E56000] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_10px_20px_rgba(255,107,0,0.3)] text-center"
              >
                Get a Free Quote
              </a>
              <a 
                href="tel:0611679944" 
                className="bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-lg transition-all text-center flex items-center justify-center gap-2"
              >
                <Phone size={20} />
                Call 061 167 9944
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { label: "Rating", val: "4.7 ⭐" },
                { label: "Reviews", val: "13+" },
                { label: "Response", val: "Fast" },
                { label: "Experience", val: "5+ Yrs" }
              ].map((stat, idx) => (
                <div key={idx} className="flex flex-col">
                  <span className="text-2xl font-bold text-white">{stat.val}</span>
                  <span className="text-gray-400 text-sm">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold mb-4">Our Premium Services</h2>
            <div className="w-24 h-1.5 bg-[#FF6B00] mx-auto rounded-full mb-6" />
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              We provide a comprehensive range of plumbing and water heating solutions tailored to meet the specific needs of Johannesburg residents.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center text-[#FF6B00] mb-6 group-hover:bg-[#FF6B00] group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.desc}
                </p>
                <a href="#contact" className="mt-6 inline-flex items-center text-[#FF6B00] font-bold hover:gap-3 transition-all">
                  Book Now <ChevronRight size={20} />
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-[#0A1628] text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold mb-8">
                Why Johannesburg Chooses <br /> 
                <span className="text-[#FF6B00]">Signature Plumbing</span>
              </h2>
              <div className="grid gap-8">
                {whyUs.map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="flex-shrink-0 w-12 h-12 bg-[#FF6B00] rounded-lg flex items-center justify-center">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-[#FF6B00] rounded-3xl opacity-20 blur-3xl" />
              <img 
                src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Plumber at work"
                className="relative rounded-3xl shadow-2xl z-10 w-full object-cover aspect-[4/5]"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-2xl z-20 hidden md:block">
                <div className="flex items-center gap-4 text-[#0A1628]">
                  <div className="text-4xl font-bold">5+</div>
                  <div className="text-sm font-bold uppercase tracking-wider text-gray-500">Years of <br /> Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="max-w-2xl">
              <h2 className="font-['Poppins'] text-4xl md:text-5xl font-bold mb-4">What Our Clients Say</h2>
              <div className="w-24 h-1.5 bg-[#FF6B00] rounded-full mb-6" />
              <p className="text-gray-600 text-lg">
                We take pride in our 4.7-star rating. Our commitment to excellence shows in every project we handle.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-2xl flex items-center gap-6 border border-gray-100">
              <div className="text-center">
                <div className="text-3xl font-bold">4.7</div>
                <div className="flex text-[#FF6B00]">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="#FF6B00" />)}
                </div>
              </div>
              <div className="h-12 w-px bg-gray-200" />
              <div className="text-sm font-bold text-gray-500 uppercase tracking-widest">
                Verified Google <br /> Reviews
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col justify-between">
                <div>
                  <div className="flex text-[#FF6B00] mb-4">
                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={18} fill="#FF6B00" />)}
                  </div>
                  <p className="text-gray-700 italic mb-6 leading-relaxed">"{review.text}"</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#0A1628] rounded-full flex items-center justify-center text-white font-bold">
                    {review.name[0]}
                  </div>
                  <div>
                    <div className="font-bold">{review.name}</div>
                    <div className="text-sm text-gray-500">Google Local Guide</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid lg:grid-cols-2">
              <div className="p-10 lg:p-16 bg-[#0A1628] text-white">
                <h2 className="font-['Poppins'] text-4xl font-bold mb-8">Get Your Free Quote</h2>
                <p className="text-gray-400 mb-12">
                  Need an emergency repair or planning a new installation? Fill out the form and we'll get back to you within 30 minutes.
                </p>

                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-[#FF6B00]/20 rounded-xl flex items-center justify-center text-[#FF6B00]">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">Call Now</div>
                      <a href="tel:0611679944" className="text-2xl font-bold hover:text-[#FF6B00] transition-colors">061 167 9944</a>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-[#FF6B00]/20 rounded-xl flex items-center justify-center text-[#FF6B00]">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">Our Location</div>
                      <div className="text-xl font-bold">200 Commissioner St, City and Suburban, Johannesburg</div>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="w-12 h-12 bg-[#FF6B00]/20 rounded-xl flex items-center justify-center text-[#FF6B00]">
                      <Clock size={24} />
                    </div>
                    <div>
                      <div className="text-sm text-gray-400 uppercase font-bold tracking-widest mb-1">Business Hours</div>
                      <div className="text-xl font-bold">Open 24 Hours / 7 Days</div>
                    </div>
                  </div>
                </div>

                <div className="mt-16 h-64 rounded-2xl overflow-hidden grayscale">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.522967670732!2d28.05315831502477!3d-26.20571198343717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950e82200631e5%3A0xc387e07661005f2b!2s200%20Commissioner%20St%2C%20City%20and%20Suburban%2C%20Johannesburg%2C%202000!5e0!3m2!1sen!2sza!4v1680000000000!5m2!1sen!2sza" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>

              <div className="p-10 lg:p-16">
                {formStatus === "success" ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center py-20"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-3xl font-bold mb-4">Message Sent!</h3>
                    <p className="text-gray-600 text-lg">
                      Thank you for reaching out. A Signature Plumbing specialist will contact you shortly.
                    </p>
                    <button 
                      onClick={() => setFormStatus("idle")}
                      className="mt-8 text-[#FF6B00] font-bold underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Your Name</label>
                        <input 
                          required 
                          name="name"
                          type="text" 
                          placeholder="John Doe" 
                          className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-4 focus:ring-[#FF6B00]/10 transition-all outline-none"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Phone Number</label>
                        <input 
                          required 
                          name="phone"
                          type="tel" 
                          placeholder="061 167 9944" 
                          className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-4 focus:ring-[#FF6B00]/10 transition-all outline-none"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Service Needed</label>
                      <select 
                        required 
                        name="service"
                        className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-4 focus:ring-[#FF6B00]/10 transition-all outline-none appearance-none bg-white"
                      >
                        <option value="">Select a service...</option>
                        <option value="Emergency Callout">Emergency Callout</option>
                        <option value="Geyser Installation">Geyser Installation</option>
                        <option value="Solar Geyser">Solar Geyser</option>
                        <option value="Water Filtration">Water Filtration</option>
                        <option value="General Maintenance">General Maintenance</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold uppercase tracking-widest text-gray-500">Message</label>
                      <textarea 
                        required 
                        name="message"
                        rows={4} 
                        placeholder="Tell us about your plumbing needs..." 
                        className="w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-4 focus:ring-[#FF6B00]/10 transition-all outline-none resize-none"
                      />
                    </div>
                    <button 
                      type="submit" 
                      disabled={formStatus === "sending"}
                      className="w-full bg-[#FF6B00] hover:bg-[#E56000] text-white py-5 rounded-xl font-bold text-xl transition-all shadow-lg transform hover:-translate-y-1 disabled:opacity-50 disabled:transform-none"
                    >
                      {formStatus === "sending" ? "Sending..." : "Request Free Quote"}
                    </button>
                    <p className="text-center text-gray-500 text-sm">
                      By submitting this form, you agree to be contacted via phone or email.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A1628] text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 lg:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-[#FF6B00] p-1.5 rounded-lg text-white">
                  <Wrench size={24} />
                </div>
                <span className="font-['Poppins'] font-bold text-xl tracking-tight">
                  Signature <span className="text-[#FF6B00]">Plumbing</span>
                </span>
              </div>
              <p className="text-gray-400 mb-8 max-w-xs">
                Johannesburg's premier plumbing and heating specialists. 24/7 service you can trust.
              </p>
              <div className="flex gap-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FF6B00] transition-colors cursor-pointer">
                    <div className="w-5 h-5 bg-current" />
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">Services</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#services" className="hover:text-[#FF6B00] transition-colors">Emergency Repairs</a></li>
                <li><a href="#services" className="hover:text-[#FF6B00] transition-colors">Geyser Installation</a></li>
                <li><a href="#services" className="hover:text-[#FF6B00] transition-colors">Solar Solutions</a></li>
                <li><a href="#services" className="hover:text-[#FF6B00] transition-colors">Water Filtration</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">Quick Links</h4>
              <ul className="space-y-4 text-gray-400">
                <li><a href="#home" className="hover:text-[#FF6B00] transition-colors">Home</a></li>
                <li><a href="#why-us" className="hover:text-[#FF6B00] transition-colors">Why Choose Us</a></li>
                <li><a href="#reviews" className="hover:text-[#FF6B00] transition-colors">Testimonials</a></li>
                <li><a href="#contact" className="hover:text-[#FF6B00] transition-colors">Get a Quote</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block">Support</h4>
              <ul className="space-y-4 text-gray-400">
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-[#FF6B00]" />
                  061 167 9944
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#FF6B00] mt-1" />
                  200 Commissioner St, Johannesburg
                </li>
                <li className="flex items-center gap-3">
                  <Clock size={16} className="text-[#FF6B00]" />
                  Open 24/7
                </li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} Signature Plumbing and Heating. All rights reserved.
            </p>
            <p className="text-gray-500 text-xs uppercase tracking-widest font-bold">
              Built with excellence by <span className="text-white">Premium Trades Digital</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
