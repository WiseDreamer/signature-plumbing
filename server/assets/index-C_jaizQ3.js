import { jsxs, jsx } from "react/jsx-runtime";
import { useState, useEffect } from "react";
import { useMutation } from "convex/react";
import { anyApi, componentsGeneric } from "convex/server";
import { Wrench, Phone, X, Menu, ChevronRight, Star, MapPin, Clock, CheckCircle2, Flame, Thermometer, Droplets, Filter, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
const api = anyApi;
componentsGeneric();
function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sendMessage = useMutation(api.messages.sendMessage);
  const [formStatus, setFormStatus] = useState("idle");
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("sending");
    const formData = new FormData(e.currentTarget);
    await sendMessage({
      name: formData.get("name"),
      phone: formData.get("phone"),
      service: formData.get("service"),
      message: formData.get("message")
    });
    setFormStatus("success");
    setTimeout(() => setFormStatus("idle"), 5e3);
    e.target.reset();
  };
  const services = [{
    title: "Emergency Callouts",
    desc: "24/7 rapid response for bursts, leaks, and urgent plumbing failures.",
    icon: /* @__PURE__ */ jsx(Clock, { className: "w-8 h-8" })
  }, {
    title: "Geyser Installation",
    desc: "Standard and small 10L units installed with precision and safety.",
    icon: /* @__PURE__ */ jsx(Flame, { className: "w-8 h-8" })
  }, {
    title: "Solar Geysers",
    desc: "Eco-friendly water heating solutions tailored for South African homes.",
    icon: /* @__PURE__ */ jsx(Thermometer, { className: "w-8 h-8" })
  }, {
    title: "Pipe & Drain Repair",
    desc: "Expert sink, drain, and supply line installation and maintenance.",
    icon: /* @__PURE__ */ jsx(Droplets, { className: "w-8 h-8" })
  }, {
    title: "Water Filters",
    desc: "Professional 3-stage water filter installation for clean, safe water.",
    icon: /* @__PURE__ */ jsx(Filter, { className: "w-8 h-8" })
  }, {
    title: "Faucet & Fixture Repair",
    desc: "Leaky faucets and broken fixtures repaired or replaced efficiently.",
    icon: /* @__PURE__ */ jsx(Wrench, { className: "w-8 h-8" })
  }];
  const reviews = [{
    name: "vuvu nyangwa",
    text: "Incredibly grateful for the prompt and professional service during a recent plumbing emergency. The team responded quickly—arriving within a short period of time after my call."
  }, {
    name: "Maxwell K",
    text: "Sent two guys who were both very professional and easy to work with. Provided a free quote and came in under the price they quoted. Great work."
  }, {
    name: "Mahlako Choenyana",
    text: "Very professional and quality work. Contracted them for several projects — sink and drain pipes, a 10L geyser, and a 3-stage filter."
  }, {
    name: "Thobile Dlamini",
    text: "They responded promptly and the work was done efficiently."
  }, {
    name: "Gift Plumbers",
    text: "They were great, arriving on time. Despite it raining, the work was clean and professional. Would recommend."
  }, {
    name: "skhethokuhle Ngwenya",
    text: "Excellent service. Our technician, Given, was very nice. He called ahead of time to let us know he was on his way."
  }];
  const whyUs = [{
    title: "Fast Response",
    desc: "We understand that plumbing issues can't wait. Our team is usually on-site within an hour.",
    icon: /* @__PURE__ */ jsx(Clock, { className: "w-6 h-6" })
  }, {
    title: "Transparent Pricing",
    desc: "Free quotes with no hidden fees. We often come in under our initial estimate.",
    icon: /* @__PURE__ */ jsx(ShieldCheck, { className: "w-6 h-6" })
  }, {
    title: "Professional Team",
    desc: "Skilled, knowledgeable, and friendly technicians like Given who respect your home.",
    icon: /* @__PURE__ */ jsx(CheckCircle2, { className: "w-6 h-6" })
  }, {
    title: "24/7 Availability",
    desc: "Day or night, rain or shine, we are ready to handle your plumbing emergencies.",
    icon: /* @__PURE__ */ jsx(Star, { className: "w-6 h-6" })
  }];
  return /* @__PURE__ */ jsxs("div", { className: "font-['Inter'] text-[#0A1628] bg-white", children: [
    /* @__PURE__ */ jsx("nav", { className: `fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-6"}`, children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-6 flex justify-between items-center", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsx("div", { className: "bg-[#FF6B00] p-1.5 rounded-lg text-white", children: /* @__PURE__ */ jsx(Wrench, { size: 24 }) }),
        /* @__PURE__ */ jsxs("span", { className: `font-['Poppins'] font-bold text-xl tracking-tight ${scrolled ? "text-[#0A1628]" : "text-white"}`, children: [
          "Signature ",
          /* @__PURE__ */ jsx("span", { className: "text-[#FF6B00]", children: "Plumbing" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "hidden md:flex items-center gap-8", children: [
        ["Home", "Services", "Why Us", "Reviews", "Contact"].map((item) => /* @__PURE__ */ jsx("a", { href: `#${item.toLowerCase().replace(" ", "-")}`, className: `font-medium transition-colors hover:text-[#FF6B00] ${scrolled ? "text-[#0A1628]" : "text-white"}`, children: item }, item)),
        /* @__PURE__ */ jsxs("a", { href: "tel:0611679944", className: "bg-[#FF6B00] hover:bg-[#E56000] text-white px-6 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg flex items-center gap-2", children: [
          /* @__PURE__ */ jsx(Phone, { size: 18 }),
          "061 167 9944"
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { className: `md:hidden ${scrolled ? "text-[#0A1628]" : "text-white"}`, onClick: () => setIsMenuOpen(!isMenuOpen), children: isMenuOpen ? /* @__PURE__ */ jsx(X, { size: 32 }) : /* @__PURE__ */ jsx(Menu, { size: 32 }) })
    ] }) }),
    /* @__PURE__ */ jsx(AnimatePresence, { children: isMenuOpen && /* @__PURE__ */ jsx(motion.div, { initial: {
      opacity: 0,
      y: -20
    }, animate: {
      opacity: 1,
      y: 0
    }, exit: {
      opacity: 0,
      y: -20
    }, className: "fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-6 text-center", children: [
      ["Home", "Services", "Why Us", "Reviews", "Contact"].map((item) => /* @__PURE__ */ jsx("a", { href: `#${item.toLowerCase().replace(" ", "-")}`, className: "text-2xl font-bold", onClick: () => setIsMenuOpen(false), children: item }, item)),
      /* @__PURE__ */ jsxs("a", { href: "tel:0611679944", className: "bg-[#FF6B00] text-white py-4 rounded-xl text-xl font-bold flex items-center justify-center gap-2", children: [
        /* @__PURE__ */ jsx(Phone, { size: 24 }),
        "061 167 9944"
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxs("section", { id: "home", className: "relative h-screen flex items-center pt-20 overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "absolute inset-0 z-0", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-r from-[#0A1628] via-[#0A1628]/80 to-transparent z-10" }),
        /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80", alt: "Plumbing Background", className: "w-full h-full object-cover" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "container mx-auto px-6 relative z-20", children: /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        x: -50
      }, animate: {
        opacity: 1,
        x: 0
      }, transition: {
        duration: 0.8
      }, className: "max-w-3xl", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center gap-2 bg-[#FF6B00]/20 border border-[#FF6B00]/30 text-[#FF6B00] px-4 py-2 rounded-full font-bold mb-6 backdrop-blur-sm", children: [
          /* @__PURE__ */ jsxs("span", { className: "relative flex h-3 w-3", children: [
            /* @__PURE__ */ jsx("span", { className: "animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF6B00] opacity-75" }),
            /* @__PURE__ */ jsx("span", { className: "relative inline-flex rounded-full h-3 w-3 bg-[#FF6B00]" })
          ] }),
          "Available 24/7 for Emergencies"
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "font-['Poppins'] text-5xl md:text-7xl font-bold text-white leading-tight mb-6", children: [
          "Johannesburg's Trusted ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-[#FF6B00]", children: "Plumbing & Heating" }),
          " Experts"
        ] }),
        /* @__PURE__ */ jsx("p", { className: "text-xl text-gray-300 mb-10 max-w-xl", children: "Professional, prompt, and transparent plumbing services for your home or business. Quality guaranteed with over 5 years of excellence." }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row gap-4", children: [
          /* @__PURE__ */ jsx("a", { href: "#contact", className: "bg-[#FF6B00] hover:bg-[#E56000] text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-[0_10px_20px_rgba(255,107,0,0.3)] text-center", children: "Get a Free Quote" }),
          /* @__PURE__ */ jsxs("a", { href: "tel:0611679944", className: "bg-white/10 hover:bg-white/20 border border-white/30 backdrop-blur-sm text-white px-8 py-4 rounded-xl font-bold text-lg transition-all text-center flex items-center justify-center gap-2", children: [
            /* @__PURE__ */ jsx(Phone, { size: 20 }),
            "Call 061 167 9944"
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-12 flex flex-wrap gap-8", children: [{
          label: "Rating",
          val: "4.7 ⭐"
        }, {
          label: "Reviews",
          val: "13+"
        }, {
          label: "Response",
          val: "Fast"
        }, {
          label: "Experience",
          val: "5+ Yrs"
        }].map((stat, idx) => /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ jsx("span", { className: "text-2xl font-bold text-white", children: stat.val }),
          /* @__PURE__ */ jsx("span", { className: "text-gray-400 text-sm", children: stat.label })
        ] }, idx)) })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx("section", { id: "services", className: "py-24 bg-gray-50", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "text-center mb-16", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-['Poppins'] text-4xl md:text-5xl font-bold mb-4", children: "Our Premium Services" }),
        /* @__PURE__ */ jsx("div", { className: "w-24 h-1.5 bg-[#FF6B00] mx-auto rounded-full mb-6" }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 max-w-2xl mx-auto text-lg", children: "We provide a comprehensive range of plumbing and water heating solutions tailored to meet the specific needs of Johannesburg residents." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: services.map((service, idx) => /* @__PURE__ */ jsxs(motion.div, { whileHover: {
        y: -10
      }, className: "bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all border border-gray-100 group", children: [
        /* @__PURE__ */ jsx("div", { className: "w-16 h-16 bg-gray-50 rounded-xl flex items-center justify-center text-[#FF6B00] mb-6 group-hover:bg-[#FF6B00] group-hover:text-white transition-colors", children: service.icon }),
        /* @__PURE__ */ jsx("h3", { className: "text-2xl font-bold mb-3", children: service.title }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 leading-relaxed", children: service.desc }),
        /* @__PURE__ */ jsxs("a", { href: "#contact", className: "mt-6 inline-flex items-center text-[#FF6B00] font-bold hover:gap-3 transition-all", children: [
          "Book Now ",
          /* @__PURE__ */ jsx(ChevronRight, { size: 20 })
        ] })
      ] }, idx)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "why-us", className: "py-24 bg-[#0A1628] text-white", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2 gap-16 items-center", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("h2", { className: "font-['Poppins'] text-4xl md:text-5xl font-bold mb-8", children: [
          "Why Johannesburg Chooses ",
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsx("span", { className: "text-[#FF6B00]", children: "Signature Plumbing" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid gap-8", children: whyUs.map((item, idx) => /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
          /* @__PURE__ */ jsx("div", { className: "flex-shrink-0 w-12 h-12 bg-[#FF6B00] rounded-lg flex items-center justify-center", children: item.icon }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h4", { className: "text-xl font-bold mb-2", children: item.title }),
            /* @__PURE__ */ jsx("p", { className: "text-gray-400 leading-relaxed", children: item.desc })
          ] })
        ] }, idx)) })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 bg-[#FF6B00] rounded-3xl opacity-20 blur-3xl" }),
        /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80", alt: "Plumber at work", className: "relative rounded-3xl shadow-2xl z-10 w-full object-cover aspect-[4/5]" }),
        /* @__PURE__ */ jsx("div", { className: "absolute -bottom-8 -left-8 bg-white p-8 rounded-2xl shadow-2xl z-20 hidden md:block", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4 text-[#0A1628]", children: [
          /* @__PURE__ */ jsx("div", { className: "text-4xl font-bold", children: "5+" }),
          /* @__PURE__ */ jsxs("div", { className: "text-sm font-bold uppercase tracking-wider text-gray-500", children: [
            "Years of ",
            /* @__PURE__ */ jsx("br", {}),
            " Excellence"
          ] })
        ] }) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsx("section", { id: "reviews", className: "py-24 bg-white overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-col md:flex-row justify-between items-end mb-16 gap-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "max-w-2xl", children: [
          /* @__PURE__ */ jsx("h2", { className: "font-['Poppins'] text-4xl md:text-5xl font-bold mb-4", children: "What Our Clients Say" }),
          /* @__PURE__ */ jsx("div", { className: "w-24 h-1.5 bg-[#FF6B00] rounded-full mb-6" }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg", children: "We take pride in our 4.7-star rating. Our commitment to excellence shows in every project we handle." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "bg-gray-50 p-6 rounded-2xl flex items-center gap-6 border border-gray-100", children: [
          /* @__PURE__ */ jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsx("div", { className: "text-3xl font-bold", children: "4.7" }),
            /* @__PURE__ */ jsx("div", { className: "flex text-[#FF6B00]", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsx(Star, { size: 16, fill: "#FF6B00" }, s)) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-12 w-px bg-gray-200" }),
          /* @__PURE__ */ jsxs("div", { className: "text-sm font-bold text-gray-500 uppercase tracking-widest", children: [
            "Verified Google ",
            /* @__PURE__ */ jsx("br", {}),
            " Reviews"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid md:grid-cols-2 lg:grid-cols-3 gap-8", children: reviews.map((review, idx) => /* @__PURE__ */ jsxs("div", { className: "bg-gray-50 p-8 rounded-2xl border border-gray-100 flex flex-col justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "flex text-[#FF6B00] mb-4", children: [1, 2, 3, 4, 5].map((s) => /* @__PURE__ */ jsx(Star, { size: 18, fill: "#FF6B00" }, s)) }),
          /* @__PURE__ */ jsxs("p", { className: "text-gray-700 italic mb-6 leading-relaxed", children: [
            '"',
            review.text,
            '"'
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 bg-[#0A1628] rounded-full flex items-center justify-center text-white font-bold", children: review.name[0] }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "font-bold", children: review.name }),
            /* @__PURE__ */ jsx("div", { className: "text-sm text-gray-500", children: "Google Local Guide" })
          ] })
        ] })
      ] }, idx)) })
    ] }) }),
    /* @__PURE__ */ jsx("section", { id: "contact", className: "py-24 bg-gray-50", children: /* @__PURE__ */ jsx("div", { className: "container mx-auto px-6", children: /* @__PURE__ */ jsx("div", { className: "bg-white rounded-3xl shadow-xl overflow-hidden", children: /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-2", children: [
      /* @__PURE__ */ jsxs("div", { className: "p-10 lg:p-16 bg-[#0A1628] text-white", children: [
        /* @__PURE__ */ jsx("h2", { className: "font-['Poppins'] text-4xl font-bold mb-8", children: "Get Your Free Quote" }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-400 mb-12", children: "Need an emergency repair or planning a new installation? Fill out the form and we'll get back to you within 30 minutes." }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-8", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
            /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#FF6B00]/20 rounded-xl flex items-center justify-center text-[#FF6B00]", children: /* @__PURE__ */ jsx(Phone, { size: 24 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "text-sm text-gray-400 uppercase font-bold tracking-widest mb-1", children: "Call Now" }),
              /* @__PURE__ */ jsx("a", { href: "tel:0611679944", className: "text-2xl font-bold hover:text-[#FF6B00] transition-colors", children: "061 167 9944" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
            /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#FF6B00]/20 rounded-xl flex items-center justify-center text-[#FF6B00]", children: /* @__PURE__ */ jsx(MapPin, { size: 24 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "text-sm text-gray-400 uppercase font-bold tracking-widest mb-1", children: "Our Location" }),
              /* @__PURE__ */ jsx("div", { className: "text-xl font-bold", children: "200 Commissioner St, City and Suburban, Johannesburg" })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex gap-6", children: [
            /* @__PURE__ */ jsx("div", { className: "w-12 h-12 bg-[#FF6B00]/20 rounded-xl flex items-center justify-center text-[#FF6B00]", children: /* @__PURE__ */ jsx(Clock, { size: 24 }) }),
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsx("div", { className: "text-sm text-gray-400 uppercase font-bold tracking-widest mb-1", children: "Business Hours" }),
              /* @__PURE__ */ jsx("div", { className: "text-xl font-bold", children: "Open 24 Hours / 7 Days" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-16 h-64 rounded-2xl overflow-hidden grayscale", children: /* @__PURE__ */ jsx("iframe", { src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.522967670732!2d28.05315831502477!3d-26.20571198343717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950e82200631e5%3A0xc387e07661005f2b!2s200%20Commissioner%20St%2C%20City%20and%20Suburban%2C%20Johannesburg%2C%202000!5e0!3m2!1sen!2sza!4v1680000000000!5m2!1sen!2sza", width: "100%", height: "100%", style: {
          border: 0
        }, allowFullScreen: true, loading: "lazy", referrerPolicy: "no-referrer-when-downgrade" }) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "p-10 lg:p-16", children: formStatus === "success" ? /* @__PURE__ */ jsxs(motion.div, { initial: {
        opacity: 0,
        scale: 0.9
      }, animate: {
        opacity: 1,
        scale: 1
      }, className: "h-full flex flex-col items-center justify-center text-center py-20", children: [
        /* @__PURE__ */ jsx("div", { className: "w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6", children: /* @__PURE__ */ jsx(CheckCircle2, { size: 40 }) }),
        /* @__PURE__ */ jsx("h3", { className: "text-3xl font-bold mb-4", children: "Message Sent!" }),
        /* @__PURE__ */ jsx("p", { className: "text-gray-600 text-lg", children: "Thank you for reaching out. A Signature Plumbing specialist will contact you shortly." }),
        /* @__PURE__ */ jsx("button", { onClick: () => setFormStatus("idle"), className: "mt-8 text-[#FF6B00] font-bold underline", children: "Send another message" })
      ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 gap-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx("label", { className: "text-sm font-bold uppercase tracking-widest text-gray-500", children: "Your Name" }),
            /* @__PURE__ */ jsx("input", { required: true, name: "name", type: "text", placeholder: "John Doe", className: "w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-4 focus:ring-[#FF6B00]/10 transition-all outline-none" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsx("label", { className: "text-sm font-bold uppercase tracking-widest text-gray-500", children: "Phone Number" }),
            /* @__PURE__ */ jsx("input", { required: true, name: "phone", type: "tel", placeholder: "061 167 9944", className: "w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-4 focus:ring-[#FF6B00]/10 transition-all outline-none" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx("label", { className: "text-sm font-bold uppercase tracking-widest text-gray-500", children: "Service Needed" }),
          /* @__PURE__ */ jsxs("select", { required: true, name: "service", className: "w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-4 focus:ring-[#FF6B00]/10 transition-all outline-none appearance-none bg-white", children: [
            /* @__PURE__ */ jsx("option", { value: "", children: "Select a service..." }),
            /* @__PURE__ */ jsx("option", { value: "Emergency Callout", children: "Emergency Callout" }),
            /* @__PURE__ */ jsx("option", { value: "Geyser Installation", children: "Geyser Installation" }),
            /* @__PURE__ */ jsx("option", { value: "Solar Geyser", children: "Solar Geyser" }),
            /* @__PURE__ */ jsx("option", { value: "Water Filtration", children: "Water Filtration" }),
            /* @__PURE__ */ jsx("option", { value: "General Maintenance", children: "General Maintenance" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsx("label", { className: "text-sm font-bold uppercase tracking-widest text-gray-500", children: "Message" }),
          /* @__PURE__ */ jsx("textarea", { required: true, name: "message", rows: 4, placeholder: "Tell us about your plumbing needs...", className: "w-full px-6 py-4 rounded-xl border border-gray-200 focus:border-[#FF6B00] focus:ring-4 focus:ring-[#FF6B00]/10 transition-all outline-none resize-none" })
        ] }),
        /* @__PURE__ */ jsx("button", { type: "submit", disabled: formStatus === "sending", className: "w-full bg-[#FF6B00] hover:bg-[#E56000] text-white py-5 rounded-xl font-bold text-xl transition-all shadow-lg transform hover:-translate-y-1 disabled:opacity-50 disabled:transform-none", children: formStatus === "sending" ? "Sending..." : "Request Free Quote" }),
        /* @__PURE__ */ jsx("p", { className: "text-center text-gray-500 text-sm", children: "By submitting this form, you agree to be contacted via phone or email." })
      ] }) })
    ] }) }) }) }),
    /* @__PURE__ */ jsx("footer", { className: "bg-[#0A1628] text-white pt-20 pb-10", children: /* @__PURE__ */ jsxs("div", { className: "container mx-auto px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16", children: [
        /* @__PURE__ */ jsxs("div", { className: "col-span-1 lg:col-span-1", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mb-6", children: [
            /* @__PURE__ */ jsx("div", { className: "bg-[#FF6B00] p-1.5 rounded-lg text-white", children: /* @__PURE__ */ jsx(Wrench, { size: 24 }) }),
            /* @__PURE__ */ jsxs("span", { className: "font-['Poppins'] font-bold text-xl tracking-tight", children: [
              "Signature ",
              /* @__PURE__ */ jsx("span", { className: "text-[#FF6B00]", children: "Plumbing" })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-gray-400 mb-8 max-w-xs", children: "Johannesburg's premier plumbing and heating specialists. 24/7 service you can trust." }),
          /* @__PURE__ */ jsx("div", { className: "flex gap-4", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#FF6B00] transition-colors cursor-pointer", children: /* @__PURE__ */ jsx("div", { className: "w-5 h-5 bg-current" }) }, i)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block", children: "Services" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-gray-400", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#services", className: "hover:text-[#FF6B00] transition-colors", children: "Emergency Repairs" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#services", className: "hover:text-[#FF6B00] transition-colors", children: "Geyser Installation" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#services", className: "hover:text-[#FF6B00] transition-colors", children: "Solar Solutions" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#services", className: "hover:text-[#FF6B00] transition-colors", children: "Water Filtration" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block", children: "Quick Links" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-gray-400", children: [
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#home", className: "hover:text-[#FF6B00] transition-colors", children: "Home" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#why-us", className: "hover:text-[#FF6B00] transition-colors", children: "Why Choose Us" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#reviews", className: "hover:text-[#FF6B00] transition-colors", children: "Testimonials" }) }),
            /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#contact", className: "hover:text-[#FF6B00] transition-colors", children: "Get a Quote" }) })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h4", { className: "text-lg font-bold mb-6 border-b border-white/10 pb-2 inline-block", children: "Support" }),
          /* @__PURE__ */ jsxs("ul", { className: "space-y-4 text-gray-400", children: [
            /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Phone, { size: 16, className: "text-[#FF6B00]" }),
              "061 167 9944"
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "flex items-start gap-3", children: [
              /* @__PURE__ */ jsx(MapPin, { size: 16, className: "text-[#FF6B00] mt-1" }),
              "200 Commissioner St, Johannesburg"
            ] }),
            /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx(Clock, { size: 16, className: "text-[#FF6B00]" }),
              "Open 24/7"
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4", children: [
        /* @__PURE__ */ jsxs("p", { className: "text-gray-500 text-sm", children: [
          "© ",
          (/* @__PURE__ */ new Date()).getFullYear(),
          " Signature Plumbing and Heating. All rights reserved."
        ] }),
        /* @__PURE__ */ jsxs("p", { className: "text-gray-500 text-xs uppercase tracking-widest font-bold", children: [
          "Built with excellence by ",
          /* @__PURE__ */ jsx("span", { className: "text-white", children: "Premium Trades Digital" })
        ] })
      ] })
    ] }) })
  ] });
}
export {
  HomePage as component
};
