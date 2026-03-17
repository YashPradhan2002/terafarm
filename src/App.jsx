import { useState, useEffect, useRef, useCallback } from "react";

// ============================================================
// DATA INJECT FILE - Central data source for all pages
// ============================================================
const SITE_DATA = {
  company: {
    name: "Terafarm",
    tagline: "Shaping the Future of Eco Farming",
    email: "hello@terafarm.com",
    phone: "+91 98765 43210",
    address: "42 Green Valley Road, Bengaluru, Karnataka 560001",
    hours: "Mon – Fri: 8:00am – 18:00pm | Sat: 9:00am – 17:00pm",
    social: { facebook: "#", twitter: "#", linkedin: "#" },
  },
  nav: [
    { label: "Home", path: "home" },
    {
      label: "About",
      path: "about",
      sub: [
        { label: "Our Story", path: "about" },
        { label: "Our Team", path: "about" },
        { label: "Careers", path: "about" },
      ],
    },
    {
      label: "Services",
      path: "services",
      sub: [
        { label: "Seed Distribution", path: "services" },
        { label: "Soil Management", path: "services" },
        { label: "Irrigation Management", path: "services" },
        { label: "Crop Rotation Planning", path: "services" },
        { label: "Detailed Field Reports", path: "services" },
        { label: "Soil Texture Mapping", path: "services" },
      ],
    },
    { label: "Projects", path: "projects" },
    {
      label: "Insights",
      path: "blog",
      sub: [
        { label: "News & Media", path: "blog" },
        { label: "How It Works", path: "blog" },
        { label: "Help & FAQs", path: "blog" },
      ],
    },
    { label: "Contact", path: "contact" },
  ],
  stats: [
    { value: "66K", label: "Expert farmers worldwide work with us today!" },
    { value: "20M", label: "Products and seeds delivered annually by us!" },
    { value: "33K", label: "Acres of growing space we plant worldwide!" },
    { value: "12+", label: "Years of farming with decades of work heritage!" },
  ],
  services: [
    {
      id: 1,
      icon: "🌱",
      title: "Seed Distribution",
      desc: "Premium quality seeds sourced from certified organic farms, tested for optimal germination rates and disease resistance.",
      features: ["Certified Organic", "High Germination Rate", "Disease Resistant"],
    },
    {
      id: 2,
      icon: "🌍",
      title: "Soil Management",
      desc: "Comprehensive soil health analysis and management plans to maximize nutrient availability and crop yield.",
      features: ["pH Analysis", "Nutrient Mapping", "Microbiome Testing"],
    },
    {
      id: 3,
      icon: "💧",
      title: "Irrigation Management",
      desc: "Smart irrigation systems that deliver precision water management, reducing waste while maximizing crop health.",
      features: ["Smart Sensors", "Water Efficiency", "Remote Monitoring"],
    },
    {
      id: 4,
      icon: "🔄",
      title: "Crop Rotation Planning",
      desc: "Strategic crop rotation plans that improve soil structure, prevent pests, and increase long-term productivity.",
      features: ["Season Planning", "Pest Prevention", "Yield Optimization"],
    },
    {
      id: 5,
      icon: "📊",
      title: "Detailed Field Reports",
      desc: "Comprehensive agronomic reports covering weed, insect and chemical recommendations tailored to your farm.",
      features: ["Weed Analysis", "Insect Monitoring", "Chemical Recommendations"],
    },
    {
      id: 6,
      icon: "🗺️",
      title: "Soil Texture Mapping",
      desc: "Advanced soil texture analysis providing critical data about your land's composition for better farming decisions.",
      features: ["Spatial Mapping", "Data Insights", "Action Plans"],
    },
  ],
  projects: [
    {
      id: 1,
      title: "Karnataka Organic Initiative",
      category: "Organic Farming",
      year: "2024",
      area: "12,000 acres",
      desc: "Converted traditional farmlands to certified organic operations across Karnataka, boosting yields by 34%.",
      img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80",
    },
    {
      id: 2,
      title: "Precision Irrigation Network",
      category: "Technology",
      year: "2024",
      area: "8,500 acres",
      desc: "Installed smart drip irrigation systems across Maharashtra reducing water usage by 45% while increasing output.",
      img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80",
    },
    {
      id: 3,
      title: "Seed Bank Revival",
      category: "Biodiversity",
      year: "2023",
      area: "25+ varieties",
      desc: "Preserved and reintroduced 25 heirloom seed varieties across Tamil Nadu, restoring regional food diversity.",
      img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80",
    },
    {
      id: 4,
      title: "Carbon Neutral Farms",
      category: "Sustainability",
      year: "2023",
      area: "5,200 acres",
      desc: "Guided 120 farms to achieve carbon neutrality through regenerative practices and renewable energy adoption.",
      img: "https://images.unsplash.com/photo-1574323347407-f5e1c0640e78?w=600&q=80",
    },
    {
      id: 5,
      title: "Drone Crop Monitoring",
      category: "AgriTech",
      year: "2024",
      area: "18,000 acres",
      desc: "Deployed autonomous drone fleets for real-time crop health monitoring, pest detection, and field mapping.",
      img: "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?w=600&q=80",
    },
    {
      id: 6,
      title: "Community Farmer Network",
      category: "Community",
      year: "2023",
      area: "500+ farmers",
      desc: "Connected 500 small-scale farmers in Andhra Pradesh to markets, reducing food waste by 60%.",
      img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=600&q=80",
    },
  ],
  testimonials: [
    {
      name: "Rajan Patel",
      company: "Patel Agro Farms",
      text: "Terafarm's soil management program transformed our fields. Crop yield increased by 28% in just one season. Outstanding expertise and support!",
      rating: 5,
    },
    {
      name: "Meera Krishnan",
      company: "Green Harvest Co.",
      text: "The precision irrigation system Terafarm installed cut our water costs by nearly half. The ROI was evident within three months.",
      rating: 5,
    },
    {
      name: "Arvind Sharma",
      company: "Sharma Organics",
      text: "After 6 weeks, our trees were already larger than 2-year-old trees! The leaves were bigger and greener — clear signs of healthier growth.",
      rating: 5,
    },
  ],
  blog: [
    {
      id: 1,
      title: "How to optimize all your farm inputs for great efficiency during low commodity prices",
      category: "Agriculture",
      tag: "Farm",
      author: "Arjun Iyer",
      date: "March 4, 2025",
      img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80",
      featured: true,
    },
    {
      id: 2,
      title: "Tax deductions available for residual fertility on purchased land and beneficial ownership",
      category: "Finance",
      author: "Priya Nair",
      date: "March 4, 2025",
      img: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&q=80",
    },
    {
      id: 3,
      title: "Can urban agriculture feed our cities sustainably? Insights from experts around the world!",
      category: "Urban Farming",
      author: "Suresh Rao",
      date: "March 4, 2025",
      img: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=600&q=80",
    },
    {
      id: 4,
      title: "Strawberries in the sun: How solar panels boost berries and cut the harming emissions!",
      category: "Technology",
      author: "Divya Menon",
      date: "March 4, 2025",
      img: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&q=80",
    },
  ],
  partners: ["AgroVision", "BioSynthesis", "EcoGrow Labs", "SeedForward", "HarvestTech"],
  process: [
    {
      step: "01",
      title: "Preparation of Soil",
      subtitle: "Bedrock of growth, optimising the soil for planting.",
      desc: "Soil preparation is crucial in the modern farming ecosystem. This process involves testing soil for nutrient and pH levels to ensure optimal growing conditions.",
    },
    {
      step: "02",
      title: "Irrigation & Fertilisation",
      subtitle: "Smart water delivery for maximum efficiency.",
      desc: "We implement precision irrigation systems paired with targeted fertilisation strategies to maximise nutrient uptake and minimise waste.",
    },
    {
      step: "03",
      title: "Pest and Disease Control",
      subtitle: "Protecting your crops with eco-safe methods.",
      desc: "Our integrated pest management approaches use environmentally responsible techniques to protect crops while preserving the broader ecosystem.",
    },
    {
      step: "04",
      title: "Harvesting & Storage",
      subtitle: "Maximising quality from field to storage.",
      desc: "Optimal harvest timing combined with advanced storage solutions ensures your crops maintain peak quality and nutritional value.",
    },
  ],
  faqs: [
    { q: "Do farmers use more land compared to the past?", a: "Modern farming techniques have allowed farmers to produce significantly more food on less land through precision agriculture, improved seeds, and better soil management practices." },
    { q: "Can farmers save and replant GMO seeds?", a: "GMO seeds can technically be saved and replanted. The misconception is a result of so-called 'terminator genes' that were researched in the 1990s to make seeds sterile, but they never made it into production." },
    { q: "Are animals consuming grain that could feed humans?", a: "While livestock do consume grain, modern regenerative farming practices are creating more efficient systems that reduce competition between animal and human food chains." },
    { q: "Do agricultural exports help the economy?", a: "Agricultural exports significantly contribute to national economies, creating jobs, generating foreign exchange, and supporting rural development across farming communities." },
  ],
};

// ============================================================
// STYLES
// ============================================================
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --green-dark: #1a3d2b;
    --green-mid: #2d6a4f;
    --green-primary: #386641;
    --green-light: #6a994e;
    --yellow: #d4a017;
    --yellow-bright: #f0b429;
    --cream: #f5f0e8;
    --cream-dark: #ede8dc;
    --white: #ffffff;
    --text-dark: #1a1a1a;
    --text-mid: #3d3d3d;
    --text-light: #6b7280;
    --font-display: 'Playfair Display', serif;
    --font-body: 'DM Sans', sans-serif;
    --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    --shadow: 0 4px 24px rgba(0,0,0,0.10);
    --shadow-lg: 0 12px 48px rgba(0,0,0,0.16);
  }

  html { scroll-behavior: smooth; }
  body { font-family: var(--font-body); color: var(--text-dark); background: var(--white); overflow-x: hidden; }

  h1, h2, h3, h4 { font-family: var(--font-display); line-height: 1.2; }
  p { line-height: 1.7; color: var(--text-mid); }

  a { text-decoration: none; color: inherit; }
  img { max-width: 100%; display: block; }

  .container { max-width: 1200px; margin: 0 auto; padding: 0 24px; }
  .section-pad { padding: 80px 0; }
  .section-pad-sm { padding: 60px 0; }

  /* Animations */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(32px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideRight {
    from { opacity: 0; transform: translateX(-32px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes slideLeft {
    from { opacity: 0; transform: translateX(32px); }
    to { opacity: 1; transform: translateX(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.9); }
    to { opacity: 1; transform: scale(1); }
  }
  @keyframes countUp {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
  @keyframes marquee {
    from { transform: translateX(0); }
    to { transform: translateX(-50%); }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.8; }
  }
  @keyframes float {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-10px); }
  }

  .animate-fadeUp { animation: fadeUp 0.7s ease forwards; }
  .animate-slideRight { animation: slideRight 0.7s ease forwards; }
  .animate-slideLeft { animation: slideLeft 0.7s ease forwards; }
  .animate-scaleIn { animation: scaleIn 0.6s ease forwards; }
  .animate-float { animation: float 3s ease-in-out infinite; }

  .delay-100 { animation-delay: 0.1s; }
  .delay-200 { animation-delay: 0.2s; }
  .delay-300 { animation-delay: 0.3s; }
  .delay-400 { animation-delay: 0.4s; }
  .delay-500 { animation-delay: 0.5s; }

  /* Buttons */
  .btn-primary {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--green-primary); color: var(--white);
    padding: 13px 28px; border-radius: 4px; font-family: var(--font-body);
    font-weight: 600; font-size: 15px; cursor: pointer; border: none;
    transition: var(--transition);
  }
  .btn-primary:hover { background: var(--green-mid); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(56,102,65,0.35); }

  .btn-outline {
    display: inline-flex; align-items: center; gap: 8px;
    background: transparent; color: var(--green-primary);
    padding: 12px 28px; border-radius: 4px; font-family: var(--font-body);
    font-weight: 600; font-size: 15px; cursor: pointer;
    border: 2px solid var(--green-primary); transition: var(--transition);
  }
  .btn-outline:hover { background: var(--green-primary); color: var(--white); transform: translateY(-2px); }

  .btn-white {
    display: inline-flex; align-items: center; gap: 8px;
    background: var(--white); color: var(--green-primary);
    padding: 13px 28px; border-radius: 4px; font-family: var(--font-body);
    font-weight: 600; font-size: 15px; cursor: pointer; border: none;
    transition: var(--transition);
  }
  .btn-white:hover { background: var(--yellow-bright); transform: translateY(-2px); }

  /* Section Labels */
  .section-label {
    display: flex; align-items: center; gap: 8px;
    font-size: 14px; font-weight: 500; color: var(--green-light);
    margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.05em;
  }
  .section-label::before { content: '🌿'; font-size: 16px; }

  /* Cards */
  .card {
    background: var(--white); border-radius: 12px;
    box-shadow: var(--shadow); overflow: hidden;
    transition: var(--transition);
  }
  .card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }

  /* Tags */
  .tag {
    display: inline-block; background: var(--green-primary); color: var(--white);
    font-size: 11px; font-weight: 600; padding: 3px 10px; border-radius: 3px;
    text-transform: uppercase; letter-spacing: 0.05em;
  }
  .tag-yellow { background: var(--yellow); }

  /* Top bar */
  .topbar {
    background: var(--green-dark); color: rgba(255,255,255,0.8);
    font-size: 13px; padding: 8px 0;
  }
  .topbar .container {
    display: flex; justify-content: space-between; align-items: center;
    flex-wrap: wrap; gap: 8px;
  }
  .topbar-left { display: flex; gap: 24px; align-items: center; flex-wrap: wrap; }
  .topbar-right { display: flex; gap: 16px; align-items: center; }
  .topbar a { color: rgba(255,255,255,0.7); transition: var(--transition); }
  .topbar a:hover { color: var(--yellow-bright); }
  .topbar-sep { color: rgba(255,255,255,0.3); }

  /* Header */
  .header {
    position: sticky; top: 0; z-index: 1000;
    background: var(--white);
    box-shadow: 0 2px 20px rgba(0,0,0,0.08);
    transition: var(--transition);
  }
  .header.scrolled { box-shadow: 0 4px 30px rgba(0,0,0,0.15); }
  .header-inner {
    display: flex; align-items: center; justify-content: space-between;
    padding: 16px 24px; max-width: 1200px; margin: 0 auto;
  }
  .logo { display: flex; align-items: center; gap: 10px; cursor: pointer; }
  .logo-icon {
    width: 44px; height: 44px; background: var(--green-primary);
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    font-size: 22px;
  }
  .logo-text { font-family: var(--font-display); font-size: 22px; font-weight: 700; color: var(--green-dark); }
  .logo-text span { color: var(--green-light); }

  /* Nav */
  .nav { display: flex; align-items: center; gap: 4px; }
  .nav-item { position: relative; }
  .nav-link {
    display: flex; align-items: center; gap: 4px;
    padding: 8px 14px; font-size: 15px; font-weight: 500;
    color: var(--text-dark); border-radius: 6px; cursor: pointer;
    transition: var(--transition); background: none; border: none; font-family: var(--font-body);
    white-space: nowrap;
  }
  .nav-link:hover, .nav-link.active { color: var(--green-primary); background: rgba(56,102,65,0.08); }
  .nav-link svg { transition: var(--transition); }
  .nav-item:hover .nav-link svg { transform: rotate(180deg); }

  .dropdown {
    position: absolute; top: calc(100% + 8px); left: 0;
    background: var(--white); border-radius: 10px;
    box-shadow: 0 16px 48px rgba(0,0,0,0.15); padding: 8px;
    min-width: 220px; z-index: 100;
    opacity: 0; visibility: hidden; transform: translateY(-8px);
    transition: var(--transition);
  }
  .nav-item:hover .dropdown { opacity: 1; visibility: visible; transform: translateY(0); }
  .dropdown-link {
    display: block; padding: 9px 14px; font-size: 14px; color: var(--text-mid);
    border-radius: 6px; transition: var(--transition); cursor: pointer; font-weight: 400;
  }
  .dropdown-link:hover { background: var(--cream); color: var(--green-primary); padding-left: 20px; }

  /* Mobile menu */
  .hamburger {
    display: none; flex-direction: column; gap: 5px; cursor: pointer;
    padding: 8px; background: none; border: none;
  }
  .hamburger span {
    display: block; width: 24px; height: 2px;
    background: var(--green-dark); border-radius: 2px; transition: var(--transition);
  }
  .hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(5px, 5px); }
  .hamburger.open span:nth-child(2) { opacity: 0; }
  .hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(5px, -5px); }

  .mobile-menu {
    display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0;
    background: var(--white); z-index: 999; padding: 80px 24px 24px;
    overflow-y: auto; flex-direction: column; gap: 4px;
  }
  .mobile-menu.open { display: flex; }
  .mobile-nav-link {
    display: block; padding: 14px 16px; font-size: 17px; font-weight: 500;
    color: var(--text-dark); border-bottom: 1px solid var(--cream-dark);
    cursor: pointer; transition: var(--transition);
  }
  .mobile-nav-link:hover { color: var(--green-primary); background: var(--cream); padding-left: 24px; }
  .mobile-close {
    position: absolute; top: 20px; right: 20px; font-size: 28px;
    background: none; border: none; cursor: pointer; color: var(--text-dark);
  }

  /* Hero */
  .hero {
    position: relative; min-height: 88vh;
    display: flex; align-items: center;
    overflow: hidden;
  }
  .hero-bg {
    position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(26,61,43,0.85) 0%, rgba(26,61,43,0.4) 60%, transparent 100%);
    z-index: 1;
  }
  .hero-img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: cover; z-index: 0;
  }
  .hero-content {
    position: relative; z-index: 2;
    max-width: 640px; padding: 60px 0;
  }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 8px;
    background: rgba(255,255,255,0.15); backdrop-filter: blur(10px);
    color: var(--white); font-size: 13px; font-weight: 500;
    padding: 6px 16px; border-radius: 20px; margin-bottom: 20px;
    border: 1px solid rgba(255,255,255,0.25);
  }
  .hero h1 {
    font-size: clamp(36px, 5vw, 64px); color: var(--white); font-weight: 900;
    margin-bottom: 20px; line-height: 1.1;
  }
  .hero h1 .accent { color: var(--yellow-bright); }
  .hero p { font-size: 17px; color: rgba(255,255,255,0.85); max-width: 480px; margin-bottom: 32px; }
  .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; }
  .hero-card {
    position: absolute; right: 80px; bottom: 80px; z-index: 3;
    background: var(--green-dark); color: var(--white); padding: 24px 28px;
    border-radius: 12px; max-width: 280px; box-shadow: var(--shadow-lg);
  }
  .hero-card h4 { font-size: 18px; margin-bottom: 8px; color: var(--white); }
  .hero-card p { font-size: 13px; color: rgba(255,255,255,0.75); margin-bottom: 16px; }
  .hero-card-check { display: flex; align-items: center; gap: 8px; font-size: 13px; color: rgba(255,255,255,0.9); margin-bottom: 6px; }
  .hero-card-check::before { content: '✓'; color: var(--yellow-bright); font-weight: 700; }

  /* Info bar */
  .info-bar { background: var(--white); padding: 24px 0; box-shadow: 0 4px 20px rgba(0,0,0,0.07); }
  .info-bar .container { display: flex; gap: 32px; flex-wrap: wrap; align-items: center; justify-content: space-between; }
  .info-item { display: flex; align-items: center; gap: 12px; }
  .info-icon { width: 44px; height: 44px; background: rgba(56,102,65,0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
  .info-item h5 { font-size: 13px; color: var(--text-light); font-family: var(--font-body); font-weight: 400; margin-bottom: 2px; }
  .info-item p { font-size: 14px; font-weight: 600; color: var(--text-dark); margin: 0; }

  /* About section */
  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
  .about-img-wrap { position: relative; }
  .about-img { width: 100%; height: 480px; object-fit: cover; border-radius: 16px; }
  .about-badge {
    position: absolute; bottom: -24px; right: -24px;
    background: var(--yellow); color: var(--white);
    padding: 20px 24px; border-radius: 12px; text-align: center;
    box-shadow: var(--shadow-lg);
  }
  .about-badge .num { font-family: var(--font-display); font-size: 48px; font-weight: 900; line-height: 1; }
  .about-badge .lbl { font-size: 12px; max-width: 100px; }
  .about-feature { display: flex; gap: 14px; margin-bottom: 20px; }
  .about-feature-icon { width: 48px; height: 48px; background: rgba(56,102,65,0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
  .about-feature h4 { font-size: 16px; margin-bottom: 4px; color: var(--text-dark); }
  .about-feature p { font-size: 14px; color: var(--text-light); margin: 0; line-height: 1.5; }

  /* Services */
  .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
  .service-card {
    background: var(--white); border-radius: 12px; padding: 32px 28px;
    border: 2px solid transparent; transition: var(--transition);
    box-shadow: 0 2px 16px rgba(0,0,0,0.06); position: relative; overflow: hidden;
  }
  .service-card::before {
    content: ''; position: absolute; bottom: 0; left: 0; right: 0;
    height: 4px; background: var(--green-primary); transform: scaleX(0);
    transition: var(--transition); transform-origin: left;
  }
  .service-card:hover { border-color: var(--green-primary); transform: translateY(-6px); box-shadow: var(--shadow-lg); }
  .service-card:hover::before { transform: scaleX(1); }
  .service-icon { font-size: 36px; margin-bottom: 16px; display: block; }
  .service-card h3 { font-size: 20px; margin-bottom: 10px; color: var(--text-dark); }
  .service-card p { font-size: 14px; color: var(--text-light); margin-bottom: 20px; line-height: 1.6; }
  .service-features { list-style: none; }
  .service-features li { font-size: 13px; color: var(--text-mid); padding: 4px 0; display: flex; align-items: center; gap: 6px; }
  .service-features li::before { content: '✓'; color: var(--green-light); font-weight: 700; }
  .service-link { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; font-weight: 600; color: var(--green-primary); margin-top: 16px; transition: var(--transition); cursor: pointer; }
  .service-link:hover { gap: 10px; }

  /* Stats */
  .stats-section { background: var(--green-dark); padding: 80px 0; position: relative; overflow: hidden; }
  .stats-section::before {
    content: ''; position: absolute; inset: 0;
    background: url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1400&q=50') center/cover;
    opacity: 0.12;
  }
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 40px; position: relative; z-index: 1; }
  .stat-item { text-align: center; }
  .stat-value { font-family: var(--font-display); font-size: 56px; font-weight: 900; color: var(--white); line-height: 1; margin-bottom: 8px; }
  .stat-value span { color: var(--yellow-bright); }
  .stat-label { font-size: 14px; color: rgba(255,255,255,0.7); max-width: 160px; margin: 0 auto; }
  .stat-divider { width: 40px; height: 3px; background: var(--yellow); margin: 12px auto 0; }

  /* Process */
  .process-section { background: var(--green-dark); padding: 80px 0; }
  .process-header { text-align: center; max-width: 640px; margin: 0 auto 60px; }
  .process-header h2 { color: var(--white); font-size: clamp(28px, 4vw, 44px); }
  .process-tabs { display: flex; gap: 12px; flex-direction: column; justify-content: center; }
  .process-tab {
    padding: 16px 24px; border-radius: 8px; cursor: pointer;
    font-size: 16px; font-weight: 500; transition: var(--transition);
    color: rgba(255,255,255,0.5); border-left: 3px solid transparent;
    font-family: var(--font-body);
  }
  .process-tab:hover { color: rgba(255,255,255,0.85); }
  .process-tab.active { color: var(--white); border-left-color: var(--yellow-bright); background: rgba(255,255,255,0.06); }
  .process-content { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 32px; align-items: center; }
  .process-img-wrap { position: relative; border-radius: 12px; overflow: hidden; height: 400px; }
  .process-img { width: 100%; height: 100%; object-fit: cover; }
  .process-text-card {
    background: var(--white); border-radius: 12px; padding: 32px;
  }
  .process-step { font-size: 13px; color: var(--text-light); margin-bottom: 8px; }
  .process-text-card h3 { font-size: 22px; margin-bottom: 12px; color: var(--text-dark); }
  .process-text-card p { font-size: 14px; color: var(--text-light); margin-bottom: 20px; }

  /* Testimonials */
  .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
  .testimonial-card {
    background: var(--white); border-radius: 14px; padding: 32px;
    box-shadow: 0 2px 20px rgba(0,0,0,0.07); transition: var(--transition);
  }
  .testimonial-card:hover { transform: translateY(-4px); box-shadow: var(--shadow-lg); }
  .stars { color: var(--yellow); font-size: 18px; margin-bottom: 16px; letter-spacing: 2px; }
  .testimonial-text { font-size: 15px; color: var(--text-mid); margin-bottom: 20px; line-height: 1.7; font-style: italic; }
  .testimonial-author { display: flex; align-items: center; gap: 12px; }
  .author-avatar { width: 44px; height: 44px; border-radius: 50%; background: var(--green-primary); display: flex; align-items: center; justify-content: center; color: var(--white); font-weight: 700; font-size: 16px; flex-shrink: 0; }
  .author-name { font-weight: 600; font-size: 15px; color: var(--text-dark); }
  .author-co { font-size: 13px; color: var(--text-light); }

  /* Partners */
  .partners-section { background: var(--cream); padding: 40px 0; overflow: hidden; }
  .partners-track { display: flex; gap: 60px; animation: marquee 20s linear infinite; white-space: nowrap; }
  .partner-name { font-size: 18px; font-weight: 700; color: var(--text-light); opacity: 0.6; transition: var(--transition); cursor: default; }
  .partner-name:hover { opacity: 1; color: var(--green-primary); }

  /* Blog */
  .blog-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; }
  .blog-featured { grid-row: span 2; position: relative; border-radius: 14px; overflow: hidden; min-height: 400px; cursor: pointer; }
  .blog-featured img { width: 100%; height: 100%; object-fit: cover; transition: var(--transition); }
  .blog-featured:hover img { transform: scale(1.03); }
  .blog-featured-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(26,61,43,0.95) 0%, transparent 60%);
    display: flex; flex-direction: column; justify-content: flex-end; padding: 32px;
  }
  .blog-featured-overlay h3 { color: var(--white); font-size: 22px; margin-bottom: 8px; }
  .blog-featured-overlay p { color: rgba(255,255,255,0.7); font-size: 13px; }
  .blog-small-card { display: flex; gap: 16px; background: var(--white); border-radius: 12px; overflow: hidden; cursor: pointer; transition: var(--transition); box-shadow: 0 2px 12px rgba(0,0,0,0.06); }
  .blog-small-card:hover { transform: translateX(4px); box-shadow: var(--shadow); }
  .blog-small-img { width: 110px; flex-shrink: 0; }
  .blog-small-img img { width: 100%; height: 100%; object-fit: cover; }
  .blog-small-content { padding: 16px 16px 16px 0; flex: 1; }
  .blog-small-meta { font-size: 12px; color: var(--text-light); margin-bottom: 6px; }
  .blog-small-content h4 { font-size: 15px; color: var(--text-dark); line-height: 1.4; margin: 0; }

  /* Newsletter */
  .newsletter-section { background: var(--cream); padding: 60px 0; }
  .newsletter-inner {
    background: var(--green-dark); border-radius: 16px; padding: 48px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center;
  }
  .newsletter-inner h2 { color: var(--white); font-size: 28px; margin-bottom: 8px; }
  .newsletter-inner p { color: rgba(255,255,255,0.7); font-size: 15px; }
  .newsletter-form { display: flex; gap: 12px; }
  .newsletter-input {
    flex: 1; padding: 14px 18px; border-radius: 6px; border: none;
    font-family: var(--font-body); font-size: 14px; background: rgba(255,255,255,0.12);
    color: var(--white); outline: none;
  }
  .newsletter-input::placeholder { color: rgba(255,255,255,0.5); }
  .newsletter-input:focus { background: rgba(255,255,255,0.2); }

  /* Contact */
  .contact-grid { display: grid; grid-template-columns: 1fr 1.6fr; gap: 60px; }
  .contact-info-card {
    background: var(--green-dark); border-radius: 14px; padding: 40px;
    color: var(--white);
  }
  .contact-info-card h2 { color: var(--white); font-size: 28px; margin-bottom: 12px; }
  .contact-info-card > p { color: rgba(255,255,255,0.75); margin-bottom: 32px; }
  .contact-detail { display: flex; align-items: flex-start; gap: 16px; margin-bottom: 24px; }
  .contact-icon { width: 46px; height: 46px; background: rgba(255,255,255,0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
  .contact-detail h5 { font-size: 13px; color: rgba(255,255,255,0.5); font-family: var(--font-body); font-weight: 400; margin-bottom: 4px; }
  .contact-detail p { font-size: 15px; color: var(--white); margin: 0; font-weight: 500; }

  .contact-form-card { background: var(--white); border-radius: 14px; padding: 40px; box-shadow: var(--shadow-lg); }
  .contact-form-card h2 { font-size: 28px; margin-bottom: 8px; }
  .contact-form-card > p { color: var(--text-light); margin-bottom: 28px; font-size: 15px; }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .form-group { margin-bottom: 16px; }
  .form-group label { display: block; font-size: 13px; font-weight: 600; color: var(--text-mid); margin-bottom: 6px; }
  .form-group input, .form-group select, .form-group textarea {
    width: 100%; padding: 13px 16px; border: 2px solid var(--cream-dark);
    border-radius: 8px; font-family: var(--font-body); font-size: 14px;
    color: var(--text-dark); background: var(--white); outline: none;
    transition: var(--transition); resize: vertical;
  }
  .form-group input:focus, .form-group select:focus, .form-group textarea:focus {
    border-color: var(--green-primary); box-shadow: 0 0 0 3px rgba(56,102,65,0.1);
  }
  .form-success { background: rgba(56,102,65,0.1); border: 2px solid var(--green-primary); border-radius: 8px; padding: 16px; color: var(--green-primary); font-weight: 600; text-align: center; margin-top: 16px; }

  /* Projects */
  .projects-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
  .project-card { border-radius: 14px; overflow: hidden; cursor: pointer; position: relative; transition: var(--transition); box-shadow: 0 2px 16px rgba(0,0,0,0.08); }
  .project-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
  .project-card img { width: 100%; height: 240px; object-fit: cover; transition: var(--transition); }
  .project-card:hover img { transform: scale(1.05); }
  .project-card-body { padding: 24px; background: var(--white); }
  .project-meta { display: flex; gap: 8px; align-items: center; margin-bottom: 10px; }
  .project-card h3 { font-size: 18px; margin-bottom: 8px; }
  .project-card p { font-size: 14px; color: var(--text-light); margin: 0; line-height: 1.6; }
  .project-stats { display: flex; gap: 16px; margin-top: 16px; padding-top: 16px; border-top: 1px solid var(--cream-dark); }
  .project-stat { font-size: 12px; color: var(--text-light); }
  .project-stat strong { display: block; font-size: 14px; color: var(--text-dark); }

  /* FAQ */
  .faq-list { max-width: 760px; margin: 0 auto; }
  .faq-item { border-bottom: 1px solid var(--cream-dark); overflow: hidden; }
  .faq-q {
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 0; cursor: pointer; font-size: 16px; font-weight: 500;
    color: var(--text-dark); transition: var(--transition); font-family: var(--font-body);
    background: none; border: none; width: 100%; text-align: left;
  }
  .faq-q:hover { color: var(--green-primary); }
  .faq-q .icon { width: 28px; height: 28px; border-radius: 50%; background: var(--green-primary); color: var(--white); display: flex; align-items: center; justify-content: center; font-size: 18px; flex-shrink: 0; transition: var(--transition); }
  .faq-q.open .icon { background: var(--yellow); transform: rotate(45deg); }
  .faq-a { padding: 0 0 20px; font-size: 14px; color: var(--text-light); line-height: 1.7; max-height: 0; overflow: hidden; transition: max-height 0.3s ease, padding 0.3s ease; }
  .faq-a.open { max-height: 200px; }

  /* Page Header */
  .page-hero {
    background: var(--green-dark); padding: 80px 0; position: relative; overflow: hidden;
  }
  .page-hero::before {
    content: ''; position: absolute; inset: 0;
    background: url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1400&q=40') center/cover;
    opacity: 0.15;
  }
  .page-hero .container { position: relative; z-index: 1; }
  .page-hero h1 { color: var(--white); font-size: clamp(32px, 5vw, 56px); margin-bottom: 12px; }
  .page-hero p { color: rgba(255,255,255,0.75); font-size: 17px; max-width: 560px; }
  .breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 13px; color: rgba(255,255,255,0.6); margin-bottom: 16px; }
  .breadcrumb span { color: var(--yellow-bright); }

  /* CTA Banner */
  .cta-section {
    background: var(--green-primary); padding: 80px 0;
    background-image: url('https://images.unsplash.com/photo-1574323347407-f5e1c0640e78?w=1400&q=40');
    background-size: cover; background-blend-mode: multiply;
    text-align: center;
  }
  .cta-section h2 { color: var(--white); font-size: clamp(28px, 4vw, 44px); margin-bottom: 16px; max-width: 640px; margin-left: auto; margin-right: auto; }
  .cta-section p { color: rgba(255,255,255,0.8); font-size: 17px; margin-bottom: 32px; }
  .cta-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

  /* Footer */
  .footer { background: var(--green-dark); color: rgba(255,255,255,0.8); padding: 80px 0 0; }
  .footer-grid { display: grid; grid-template-columns: 2fr 1fr 1.2fr 1fr 1.2fr; gap: 40px; margin-bottom: 60px; }
  .footer-brand p { font-size: 14px; color: rgba(255,255,255,0.6); margin: 16px 0 20px; max-width: 260px; line-height: 1.7; }
  .footer-social { display: flex; gap: 12px; }
  .social-link { width: 36px; height: 36px; border-radius: 8px; background: rgba(255,255,255,0.1); display: flex; align-items: center; justify-content: center; font-size: 16px; transition: var(--transition); cursor: pointer; }
  .social-link:hover { background: var(--green-light); transform: translateY(-2px); }
  .footer-col h5 { color: var(--white); font-size: 16px; font-weight: 600; margin-bottom: 16px; font-family: var(--font-body); }
  .footer-links { list-style: none; }
  .footer-links li { margin-bottom: 10px; }
  .footer-links a { font-size: 14px; color: rgba(255,255,255,0.6); transition: var(--transition); cursor: pointer; }
  .footer-links a:hover { color: var(--yellow-bright); padding-left: 4px; }
  .footer-contact-item { display: flex; gap: 10px; margin-bottom: 14px; }
  .footer-contact-item span { font-size: 14px; color: rgba(255,255,255,0.6); line-height: 1.5; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.08); padding: 24px 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: gap; gap: 12px; }
  .footer-bottom p { font-size: 13px; color: rgba(255,255,255,0.5); }
  .footer-bottom-links { display: flex; gap: 20px; }
  .footer-bottom-links a { font-size: 13px; color: rgba(255,255,255,0.5); transition: var(--transition); cursor: pointer; }
  .footer-bottom-links a:hover { color: var(--white); }

  /* Scroll to top */
  .scroll-top {
    position: fixed; bottom: 32px; right: 32px; z-index: 500;
    width: 48px; height: 48px; border-radius: 50%;
    background: var(--green-primary); color: var(--white);
    border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;
    font-size: 20px; box-shadow: var(--shadow-lg); transition: var(--transition);
    opacity: 0; visibility: hidden;
  }
  .scroll-top.visible { opacity: 1; visibility: visible; }
  .scroll-top:hover { background: var(--green-mid); transform: translateY(-3px); }

  /* Values grid on about */
  .values-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .value-card { padding: 28px; background: var(--cream); border-radius: 12px; transition: var(--transition); }
  .value-card:hover { background: var(--green-primary); color: var(--white); transform: translateY(-4px); }
  .value-card:hover h4, .value-card:hover p { color: var(--white); }
  .value-card:hover .value-icon { background: rgba(255,255,255,0.2); }
  .value-icon { width: 48px; height: 48px; background: rgba(56,102,65,0.12); border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 24px; margin-bottom: 14px; transition: var(--transition); }
  .value-card h4 { font-size: 17px; margin-bottom: 6px; transition: var(--transition); }
  .value-card p { font-size: 14px; color: var(--text-light); margin: 0; transition: var(--transition); }

  /* Team */
  .team-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
  .team-card { background: var(--white); border-radius: 12px; overflow: hidden; box-shadow: 0 2px 16px rgba(0,0,0,0.07); transition: var(--transition); text-align: center; }
  .team-card:hover { transform: translateY(-6px); box-shadow: var(--shadow-lg); }
  .team-img { width: 100%; height: 220px; object-fit: cover; }
  .team-body { padding: 20px; }
  .team-name { font-size: 17px; font-weight: 600; margin-bottom: 4px; }
  .team-role { font-size: 13px; color: var(--green-primary); font-weight: 500; }

  /* Responsive */
  @media (max-width: 1024px) {
    .about-grid { grid-template-columns: 1fr; gap: 60px; }
    .about-badge { right: 16px; }
    .services-grid { grid-template-columns: repeat(2, 1fr); }
    .stats-grid { grid-template-columns: repeat(2, 1fr); gap: 32px; }
    .process-content { grid-template-columns: 1fr 1fr; }
    .process-tabs { flex-direction: row; flex-wrap: wrap; }
    .testimonials-grid { grid-template-columns: repeat(2, 1fr); }
    .footer-grid { grid-template-columns: 1fr 1fr; }
    .projects-grid { grid-template-columns: repeat(2, 1fr); }
    .team-grid { grid-template-columns: repeat(2, 1fr); }
    .hero-card { display: none; }
    .newsletter-inner { grid-template-columns: 1fr; gap: 24px; }
    .contact-grid { grid-template-columns: 1fr; }
    .values-grid { grid-template-columns: repeat(2, 1fr); }
  }

  @media (max-width: 768px) {
    .nav { display: none; }
    .hamburger { display: flex; }
    .topbar .topbar-right { display: none; }
    .services-grid { grid-template-columns: 1fr; }
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .process-content { grid-template-columns: 1fr; }
    .process-img-wrap { height: 280px; }
    .testimonials-grid { grid-template-columns: 1fr; }
    .blog-grid { grid-template-columns: 1fr; }
    .blog-featured { min-height: 320px; }
    .projects-grid { grid-template-columns: 1fr; }
    .footer-grid { grid-template-columns: 1fr; }
    .team-grid { grid-template-columns: repeat(2, 1fr); }
    .values-grid { grid-template-columns: 1fr; }
    .form-row { grid-template-columns: 1fr; }
    .info-bar .container { justify-content: flex-start; }
    .hero-btns { flex-direction: column; }
    .newsletter-form { flex-direction: column; }
    .footer-bottom { flex-direction: column; text-align: center; }
    .hero h1 { font-size: 34px; }
    .section-pad { padding: 60px 0; }
    .about-badge { position: static; margin-top: 16px; display: inline-block; }
    .about-img { height: 320px; }
  }

  @media (max-width: 480px) {
    .stats-grid { grid-template-columns: 1fr; }
    .stat-value { font-size: 40px; }
    .team-grid { grid-template-columns: 1fr; }
    .hero { min-height: 70vh; }
    .container { padding: 0 16px; }
  }
`;

// ============================================================
// COMPONENTS
// ============================================================

function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function AnimatedSection({ children, className = "", delay = 0, style = {} }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(30px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Logo({ navigate }) {
  return (
    <div className="logo" onClick={() => navigate("home")}>
      <div className="logo-icon">🌾</div>
      <div className="logo-text">Tera<span>farm</span></div>
    </div>
  );
}

function TopBar() {
  return (
    <div className="topbar">
      <div className="container">
        <div className="topbar-left">
          <a href={`mailto:${SITE_DATA.company.email}`}>📧 {SITE_DATA.company.email}</a>
          <span className="topbar-sep">|</span>
          <a href={`tel:${SITE_DATA.company.phone}`}>📞 {SITE_DATA.company.phone}</a>
          <span className="topbar-sep">|</span>
          <span>📍 {SITE_DATA.company.address}</span>
        </div>
        <div className="topbar-right">
          <a href="#">Pricing</a>
          <span className="topbar-sep">|</span>
          <a href="#">Careers</a>
          <span className="topbar-sep">|</span>
          <a href="#">FAQs</a>
          <span style={{ display: "flex", gap: 8, marginLeft: 8 }}>
            <a href="#">🐦</a>
            <a href="#">💼</a>
          </span>
        </div>
      </div>
    </div>
  );
}

function Header({ currentPage, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <>
      <header className={`header${scrolled ? " scrolled" : ""}`}>
        <div className="header-inner">
          <Logo navigate={navigate} />
          <nav className="nav">
            {SITE_DATA.nav.map((item) => (
              <div className="nav-item" key={item.path}>
                <button
                  className={`nav-link${currentPage === item.path ? " active" : ""}`}
                  onClick={() => navigate(item.path)}
                >
                  {item.label}
                  {item.sub && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  )}
                </button>
                {item.sub && (
                  <div className="dropdown">
                    {item.sub.map((s) => (
                      <div className="dropdown-link" key={s.label} onClick={() => navigate(s.path)}>{s.label}</div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <button className="btn-primary" onClick={() => navigate("contact")} style={{ padding: "10px 20px", fontSize: 14 }}>
            Get In Touch →
          </button>
          <button className={`hamburger${menuOpen ? " open" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      {/* Mobile menu */}
      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        <button className="mobile-close" onClick={() => setMenuOpen(false)}>✕</button>
        <Logo navigate={(p) => { navigate(p); setMenuOpen(false); }} />
        <div style={{ marginTop: 24 }} />
        {SITE_DATA.nav.map((item) => (
          <div className="mobile-nav-link" key={item.path} onClick={() => { navigate(item.path); setMenuOpen(false); }}>
            {item.label}
          </div>
        ))}
        <div style={{ marginTop: 20 }}>
          <button className="btn-primary" style={{ width: "100%" }} onClick={() => { navigate("contact"); setMenuOpen(false); }}>
            Get In Touch →
          </button>
        </div>
      </div>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo navigate={navigate} />
            <p>Our commitment is to help farmers have the technologies they need to protect the crops and empowering the future of food production!</p>
            <div className="footer-social">
              <div className="social-link" onClick={() => navigate("contact")}>🐦</div>
              <div className="social-link" onClick={() => navigate("contact")}>📘</div>
              <div className="social-link" onClick={() => navigate("contact")}>💼</div>
            </div>
          </div>
          <div className="footer-col">
            <h5>About</h5>
            <ul className="footer-links">
              <li><a onClick={() => navigate("about")}>About Us</a></li>
              <li><a onClick={() => navigate("about")}>Our Farmers</a></li>
              <li><a onClick={() => navigate("about")}>Our Products</a></li>
              <li><a onClick={() => navigate("contact")}>Contact Us</a></li>
              <li><a onClick={() => navigate("about")}>Careers</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Services</h5>
            <ul className="footer-links">
              {SITE_DATA.services.map((s) => (
                <li key={s.id}><a onClick={() => navigate("services")}>{s.title}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h5>Resources</h5>
            <ul className="footer-links">
              <li><a onClick={() => navigate("blog")}>News & Media</a></li>
              <li><a onClick={() => navigate("blog")}>How It Works</a></li>
              <li><a onClick={() => navigate("blog")}>Help & FAQs</a></li>
              <li><a onClick={() => navigate("about")}>Awards</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h5>Quick Contact</h5>
            <div className="footer-contact-item">
              <span>📍</span>
              <span>{SITE_DATA.company.address}</span>
            </div>
            <div className="footer-contact-item">
              <span>📧</span>
              <span>{SITE_DATA.company.email}</span>
            </div>
            <div className="footer-contact-item">
              <span>📞</span>
              <span>{SITE_DATA.company.phone}</span>
            </div>
            <div className="footer-contact-item">
              <span>🕐</span>
              <span>{SITE_DATA.company.hours}</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginTop: 0 }}>
        <div className="container">
          <div className="footer-bottom">
            <p>© 2025 {SITE_DATA.company.name}. All Rights Reserved.</p>
            <div className="footer-bottom-links">
              <a>Terms & Conditions</a>
              <a>Privacy Policy</a>
              <a>Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function PartnersBar() {
  const doubled = [...SITE_DATA.partners, ...SITE_DATA.partners];
  return (
    <div className="partners-section">
      <div style={{ overflow: "hidden", padding: "8px 0" }}>
        <p style={{ textAlign: "center", fontSize: 13, color: "var(--text-light)", marginBottom: 16 }}>
          Trusted by {SITE_DATA.stats[0].value} agriculture companies around the globe!
        </p>
        <div className="partners-track">
          {doubled.map((p, i) => (
            <span className="partner-name" key={i}>🌿 {p}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

function StatsSection() {
  const [ref, visible] = useScrollReveal();
  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid" ref={ref}>
          {SITE_DATA.stats.map((s, i) => (
            <div className="stat-item" key={i} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: `all 0.7s ease ${i * 0.15}s` }}>
              <div className="stat-value">{s.value.replace(/\d+/, n => n)}</div>
              <div className="stat-divider" />
              <p className="stat-label">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="section-pad" style={{ background: "var(--cream)" }}>
      <div className="container">
        <AnimatedSection style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="section-label" style={{ justifyContent: "center" }}>What our customers feel about our services!</div>
          <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)" }}>Devoting time and effort<br />to provide quality services to our customers.</h2>
        </AnimatedSection>
        <div className="testimonials-grid">
          {SITE_DATA.testimonials.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="testimonial-card">
                <div className="stars">{"★".repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t.name[0]}</div>
                  <div>
                    <div className="author-name">{t.name}</div>
                    <div className="author-co">{t.company}</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section className="newsletter-section">
      <div className="container">
        <AnimatedSection>
          <div className="newsletter-inner">
            <div>
              <h2>Stay Updated</h2>
              <p>Our newsletter is a mix of tips and trends, sign up for alerts, deals, news and insights from us.</p>
            </div>
            <div>
              {sent ? (
                <div className="form-success">🎉 Thank you for subscribing!</div>
              ) : (
                <div className="newsletter-form">
                  <input
                    className="newsletter-input"
                    placeholder="Your Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button className="btn-primary" onClick={() => { if (email) setSent(true); }}>
                    Subscribe →
                  </button>
                </div>
              )}
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginTop: 8 }}>
                By subscribing, you accept our Privacy Policy.
              </p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

function CTASection({ navigate }) {
  return (
    <section className="cta-section">
      <div className="container">
        <AnimatedSection>
          <h2>Empowering agriculture and eco farming with sustainable practices and innovations!</h2>
          <p>Join thousands of farmers already transforming their land with Terafarm.</p>
          <div className="cta-btns">
            <button className="btn-white" onClick={() => navigate("contact")}>Get Started Today →</button>
            <button className="btn-outline" style={{ borderColor: "rgba(255,255,255,0.5)", color: "#fff" }} onClick={() => navigate("about")}>Learn More</button>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ============================================================
// PAGE: HOME
// ============================================================
function HomePage({ navigate }) {
  const [activeProcess, setActiveProcess] = useState(0);

  const heroImages = [
    "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1400&q=80",
    "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1400&q=80",
  ];

  return (
    <div>
      {/* Hero */}
      <section className="hero">
        <img className="hero-img" src={heroImages[0]} alt="Terafarm hero" />
        <div className="hero-bg" />
        <div className="container">
          <div className="hero-content animate-fadeUp">
            <div className="hero-badge">🌿 Delivering sustainable and innovative agriculture solutions</div>
            <h1>Shaping A Future<br />For <span className="accent">Eco Farming</span><br />&amp; New Agriculture!</h1>
            <p>Our Agriculture businesses deliver agronomic advice, services, and inputs to livestock, fruit, and vegetables. Smart chain solutions for all primary food production fields.</p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => navigate("services")}>Explore Our Services →</button>
              <button className="btn-white" onClick={() => navigate("about")}>About Us</button>
            </div>
          </div>
        </div>
        <div className="hero-card animate-slideLeft" style={{ animationDelay: "0.4s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <div style={{ fontSize: 32 }}>🌱</div>
            <div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>Terafarm</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>Delivering Sustainable<br />Agriculture Solutions!</div>
            </div>
          </div>
          <p>Techniques that prioritise health of our land and customers within the regional agricultural market.</p>
          {["100% Organic Products", "The Best Ingredients", "Eco Certified Practices"].map((f) => (
            <div className="hero-card-check" key={f}>{f}</div>
          ))}
        </div>
      </section>

      {/* Info Bar */}
      <div className="info-bar">
        <div className="container">
          <div className="info-item">
            <div className="info-icon">📧</div>
            <div>
              <h5>Quick Contact</h5>
              <p>{SITE_DATA.company.email}</p>
            </div>
          </div>
          <div style={{ width: 1, height: 40, background: "var(--cream-dark)" }} />
          <div className="info-item">
            <div className="info-icon">📍</div>
            <div>
              <h5>Our Location</h5>
              <p>Bengaluru, Karnataka</p>
            </div>
          </div>
          <div style={{ width: 1, height: 40, background: "var(--cream-dark)" }} />
          <div className="info-item">
            <div className="info-icon">⭐</div>
            <div>
              <h5>Customer Rating</h5>
              <p>Rated 4.9 stars</p>
            </div>
          </div>
          <div style={{ width: 1, height: 40, background: "var(--cream-dark)" }} />
          <div className="info-item">
            <div className="info-icon">🕐</div>
            <div>
              <h5>Working Hours</h5>
              <p>Mon–Sat: 8am–6pm</p>
            </div>
          </div>
        </div>
      </div>

      {/* About intro */}
      <section className="section-pad">
        <div className="container">
          <div className="about-grid">
            <AnimatedSection>
              <div className="about-img-wrap">
                <img className="about-img" src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=700&q=80" alt="Farming" />
                <div className="about-badge animate-float">
                  <div className="num">12</div>
                  <div className="lbl">Years of Farming Heritage</div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="section-label">Delivering sustainable and innovative agriculture solutions.</div>
              <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)", marginBottom: 20 }}>
                Our commitment is to produce quality crops and empowering the future of food production!
              </h2>
              <p style={{ marginBottom: 16 }}>
                We help farmers and consumers have the technologies they need to protect the crops and the ecosystems from the threat of pests, weeds diseases in an environmentally sound, safe, and sustainable way.
              </p>
              <p style={{ marginBottom: 28 }}>
                With 12 years of experience, we utilize deep industry knowledge, insights and innovation expertise to create solutions for tomorrow.
              </p>
              <div className="about-feature">
                <div className="about-feature-icon">👨‍🌾</div>
                <div>
                  <h4>Always support farmers</h4>
                  <p>Farmers strengthen their soil health while increasing crop yields &amp; profitability.</p>
                </div>
              </div>
              <div className="about-feature">
                <div className="about-feature-icon">♻️</div>
                <div>
                  <h4>Power of regeneration</h4>
                  <p>Shifting agriculture from being carbon emitter to a powerful carbon sink.</p>
                </div>
              </div>
              <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => navigate("about")}>More About Us →</button>
                <button className="btn-outline" onClick={() => navigate("contact")}>Contact Us</button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section-pad" style={{ background: "var(--cream)" }}>
        <div className="container">
          <AnimatedSection style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Let's start your farming journey together!</div>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)" }}>
              Innovative solutions for agriculture<br />optimal crops growth &amp; soil health.
            </h2>
          </AnimatedSection>
          <div className="services-grid">
            {SITE_DATA.services.map((s, i) => (
              <AnimatedSection key={s.id} delay={i * 0.1}>
                <div className="service-card">
                  <span className="service-icon">{s.icon}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul className="service-features">
                    {s.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <div className="service-link" onClick={() => navigate("services")}>Explore More →</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Process */}
      <section className="process-section">
        <div className="container">
          <AnimatedSection>
            <div className="process-header">
              <div className="section-label" style={{ justifyContent: "center", color: "rgba(255,255,255,0.6)" }}>
                Empowering agriculture and eco farming
              </div>
              <h2>Innovative solutions with sustainable practices and innovations!</h2>
              <p style={{ color: "rgba(255,255,255,0.65)", marginTop: 16 }}>
                The Modern Farming Ecosystem has transformed the traditional approach to agriculture, introducing a series of sophisticated steps in the lifecycle of a crop.
              </p>
            </div>
          </AnimatedSection>
          <div className="process-content">
            <div className="process-tabs">
              {SITE_DATA.process.map((p, i) => (
                <button
                  key={i}
                  className={`process-tab${activeProcess === i ? " active" : ""}`}
                  onClick={() => setActiveProcess(i)}
                >
                  <span style={{ fontSize: 12, opacity: 0.5, display: "block", marginBottom: 2 }}>{p.step}/04</span>
                  {p.title}
                </button>
              ))}
            </div>
            <div className="process-img-wrap" key={activeProcess} style={{ animation: "scaleIn 0.5s ease" }}>
              <img className="process-img" src={`https://images.unsplash.com/photo-${activeProcess === 0 ? "1574323347407-f5e1c0640e78" : activeProcess === 1 ? "1500937386664-56d1dfef3854" : activeProcess === 2 ? "1586771107445-d3ca888129ff" : "1625246333195-78d9c38ad449"}?w=600&q=80`} alt="" />
            </div>
            <div className="process-text-card" key={`txt-${activeProcess}`} style={{ animation: "fadeUp 0.5s ease" }}>
              <div className="process-step">0{activeProcess + 1}/04</div>
              <h3>{SITE_DATA.process[activeProcess].subtitle}</h3>
              <p>{SITE_DATA.process[activeProcess].desc}</p>
              {["100% Organic Products", "The Best Ingredients", "Eco Certified"].map((f) => (
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, marginBottom: 6, color: "var(--text-mid)" }} key={f}>
                  <span style={{ color: "var(--green-primary)", fontWeight: 700 }}>✓</span> {f}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <PartnersBar />

      {/* Blog */}
      <section className="section-pad">
        <div className="container">
          <AnimatedSection style={{ marginBottom: 40 }}>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", color: "var(--green-primary)" }}>Latest ideas &amp; insights!</h2>
          </AnimatedSection>
          <div className="blog-grid">
            {SITE_DATA.blog.filter((b) => b.featured).map((b) => (
              <div className="blog-featured" key={b.id} onClick={() => navigate("blog")}>
                <img src={b.img} alt={b.title} />
                <div className="blog-featured-overlay">
                  <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                    <span className="tag">{b.category}</span>
                    {b.tag && <span className="tag tag-yellow">{b.tag}</span>}
                  </div>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>{b.date} · {b.author}</p>
                  <h3>{b.title}</h3>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {SITE_DATA.blog.filter((b) => !b.featured).map((b) => (
                <div className="blog-small-card" key={b.id} onClick={() => navigate("blog")}>
                  <div className="blog-small-img"><img src={b.img} alt={b.title} /></div>
                  <div className="blog-small-content">
                    <div className="blog-small-meta">{b.date} · {b.author}</div>
                    <h4>{b.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <NewsletterSection />
      <CTASection navigate={navigate} />
    </div>
  );
}

// ============================================================
// PAGE: ABOUT
// ============================================================
function AboutPage({ navigate }) {
  const [openFaq, setOpenFaq] = useState(null);
  const team = [
    { name: "Vikram Reddy", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
    { name: "Ananya Krishnan", role: "Head of Agronomy", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
    { name: "Rajesh Kumar", role: "Technology Director", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
    { name: "Priya Sharma", role: "Operations Lead", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
  ];
  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">Home <span>›</span> <span>About Us</span></div>
          <h1>Growing Excellence<br />Together</h1>
          <p>We are dedicated to transforming agriculture through innovation, sustainability, and deep commitment to farmers worldwide.</p>
        </div>
      </div>

      {/* Mission */}
      <section className="section-pad">
        <div className="container">
          <div className="about-grid">
            <AnimatedSection>
              <div className="about-img-wrap">
                <img className="about-img" src="https://images.unsplash.com/photo-1471193945509-9ad0617afabf?w=700&q=80" alt="About Terafarm" />
                <div className="about-badge animate-float">
                  <div className="num">12+</div>
                  <div className="lbl">Years of Farming Heritage</div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="section-label">We conduct our business with integrity.</div>
              <h2 style={{ fontSize: "clamp(26px, 3vw, 38px)", marginBottom: 20 }}>
                Feeding the world with consistency, responsible, and sustainable way!
              </h2>
              <p style={{ marginBottom: 16 }}>
                We put people's physical safety above all else by helping colleagues and those we interact with reach their full potential by respecting everyone, being inclusive and valuing differences.
              </p>
              <p style={{ marginBottom: 28 }}>
                Our approach goes beyond organic, it is always social because people are at the heart of everything we do from the fields of agriculture and forestry work together with partners from processing to trade.
              </p>
              {[
                { label: "Irrigation and fertilisation", pct: 78 },
                { label: "Agriculture and seed supply", pct: 68 },
                { label: "Pest and disease control", pct: 55 },
              ].map((bar) => (
                <div key={bar.label} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, marginBottom: 6 }}>
                    <span>{bar.label}</span><span style={{ color: "var(--green-primary)", fontWeight: 600 }}>{bar.pct}%</span>
                  </div>
                  <div style={{ height: 6, background: "var(--cream-dark)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${bar.pct}%`, background: "var(--yellow)", borderRadius: 3, transition: "width 1s ease" }} />
                  </div>
                </div>
              ))}
              <div style={{ display: "flex", gap: 16, marginTop: 24, flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => navigate("contact")}>How It Works →</button>
                <button className="btn-outline" onClick={() => navigate("about")}>Meet Our Team</button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <StatsSection />

      {/* Values */}
      <section className="section-pad">
        <div className="container">
          <AnimatedSection style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Unlocking nature to enrich people's lives.</div>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)" }}>Our Core Values</h2>
          </AnimatedSection>
          <div className="values-grid">
            {[
              { icon: "🌱", title: "Sustainability", desc: "Every decision we make considers its long-term impact on our planet and future generations." },
              { icon: "🤝", title: "Partnership", desc: "We build lasting relationships with farmers, cooperatives, and communities." },
              { icon: "🔬", title: "Innovation", desc: "Cutting-edge AgriTech solutions that solve real problems on real farms." },
              { icon: "🌍", title: "Integrity", desc: "Honest, transparent practices in every crop cycle and business interaction." },
              { icon: "👨‍🌾", title: "Farmer First", desc: "Farmers are at the centre of our mission — we exist to empower their success." },
              { icon: "📈", title: "Growth", desc: "We drive measurable improvement in yield, soil health, and farmer income." },
            ].map((v, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="value-card">
                  <div className="value-icon">{v.icon}</div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-pad" style={{ background: "var(--cream)" }}>
        <div className="container">
          <AnimatedSection style={{ textAlign: "center", marginBottom: 48 }}>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)" }}>Meet Our Team</h2>
            <p style={{ maxWidth: 480, margin: "12px auto 0" }}>Our experts bring decades of combined experience in agronomy, technology, and sustainable farming.</p>
          </AnimatedSection>
          <div className="team-grid">
            {team.map((m, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className="team-card">
                  <img className="team-img" src={m.img} alt={m.name} />
                  <div className="team-body">
                    <div className="team-name">{m.name}</div>
                    <div className="team-role">{m.role}</div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad">
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "start" }}>
            <AnimatedSection>
              <div className="section-label">Growing with questions</div>
              <h2 style={{ fontSize: "clamp(26px, 3vw, 38px)", marginBottom: 20 }}>Our expert team works closely with each client to offer tailored solutions.</h2>
              <p style={{ marginBottom: 16 }}>We are committed to build long lasting partnerships with our clients which founded on trust and collaboration in our work.</p>
              <p>We help foster a sustainable growth for our clients to contribute the industry's advancement.</p>
              <div style={{ background: "var(--green-primary)", color: "var(--white)", borderRadius: 12, padding: "20px 24px", marginTop: 32, display: "flex", gap: 16, alignItems: "center" }}>
                <div style={{ fontSize: 40 }}>🌾</div>
                <div>
                  <div style={{ fontSize: 36, fontWeight: 900, fontFamily: "var(--font-display)", lineHeight: 1 }}>12</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>Years of farming with decades of work heritage!</div>
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="faq-list">
                {SITE_DATA.faqs.map((f, i) => (
                  <div className="faq-item" key={i}>
                    <button className={`faq-q${openFaq === i ? " open" : ""}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                      {f.q}
                      <div className="icon">{openFaq === i ? "−" : "+"}</div>
                    </button>
                    <div className={`faq-a${openFaq === i ? " open" : ""}`}>{f.a}</div>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      <CTASection navigate={navigate} />
    </div>
  );
}

// ============================================================
// PAGE: SERVICES
// ============================================================
function ServicesPage({ navigate }) {
  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">Home <span>›</span> <span>Services</span></div>
          <h1>Our Agriculture<br />Services</h1>
          <p>Comprehensive agronomic solutions designed to maximize yield, sustainability, and profitability for your farm.</p>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <AnimatedSection style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Providing the highest quality of service</div>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)" }}>Everything your farm needs to thrive</h2>
          </AnimatedSection>
          <div className="services-grid">
            {SITE_DATA.services.map((s, i) => (
              <AnimatedSection key={s.id} delay={i * 0.1}>
                <div className="service-card">
                  <span className="service-icon">{s.icon}</span>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul className="service-features">
                    {s.features.map((f) => <li key={f}>{f}</li>)}
                  </ul>
                  <div className="service-link" onClick={() => navigate("contact")}>Learn More →</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />

      {/* How It Works */}
      <section className="section-pad">
        <div className="container">
          <AnimatedSection style={{ textAlign: "center", marginBottom: 48 }}>
            <div className="section-label" style={{ justifyContent: "center" }}>Simple process, powerful results</div>
            <h2 style={{ fontSize: "clamp(26px, 3.5vw, 40px)" }}>How Terafarm Works</h2>
          </AnimatedSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {[
              { step: "01", icon: "🔍", title: "Farm Assessment", desc: "We conduct a thorough analysis of your land, soil type, climate, and current practices." },
              { step: "02", icon: "📋", title: "Custom Plan", desc: "Our agronomists create a tailored plan addressing your specific challenges and goals." },
              { step: "03", icon: "⚙️", title: "Implementation", desc: "We deploy our solutions with hands-on support from our experienced field teams." },
              { step: "04", icon: "📈", title: "Ongoing Monitoring", desc: "Continuous tracking and optimization ensures sustainable, improving results over time." },
            ].map((s, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div style={{ textAlign: "center", padding: 24 }}>
                  <div style={{ fontSize: 40, marginBottom: 12 }}>{s.icon}</div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: "var(--green-light)", letterSpacing: "0.1em", marginBottom: 8 }}>STEP {s.step}</div>
                  <h3 style={{ fontSize: 18, marginBottom: 10 }}>{s.title}</h3>
                  <p style={{ fontSize: 14, color: "var(--text-light)" }}>{s.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <CTASection navigate={navigate} />
    </div>
  );
}

// ============================================================
// PAGE: PROJECTS
// ============================================================
function ProjectsPage({ navigate }) {
  const [filter, setFilter] = useState("All");
  const cats = ["All", ...new Set(SITE_DATA.projects.map((p) => p.category))];
  const filtered = filter === "All" ? SITE_DATA.projects : SITE_DATA.projects.filter((p) => p.category === filter);

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">Home <span>›</span> <span>Projects</span></div>
          <h1>Our Impact<br />Across Fields</h1>
          <p>Real results from real farms — explore how Terafarm is transforming agriculture across India and beyond.</p>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <AnimatedSection style={{ marginBottom: 40 }}>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              {cats.map((c) => (
                <button key={c} onClick={() => setFilter(c)} style={{
                  padding: "8px 20px", borderRadius: 20, cursor: "pointer", fontFamily: "var(--font-body)",
                  fontWeight: 500, fontSize: 14, transition: "var(--transition)",
                  background: filter === c ? "var(--green-primary)" : "var(--cream)",
                  color: filter === c ? "#fff" : "var(--text-mid)",
                  border: "none",
                }}>
                  {c}
                </button>
              ))}
            </div>
          </AnimatedSection>

          <div className="projects-grid">
            {filtered.map((p, i) => (
              <AnimatedSection key={p.id} delay={i * 0.1}>
                <div className="project-card">
                  <div style={{ overflow: "hidden" }}>
                    <img src={p.img} alt={p.title} style={{ width: "100%", height: 240, objectFit: "cover", transition: "transform 0.4s ease" }}
                      onMouseEnter={(e) => e.target.style.transform = "scale(1.06)"}
                      onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                    />
                  </div>
                  <div className="project-card-body">
                    <div className="project-meta">
                      <span className="tag">{p.category}</span>
                      <span style={{ fontSize: 12, color: "var(--text-light)" }}>{p.year}</span>
                    </div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                    <div className="project-stats">
                      <div className="project-stat"><strong>{p.area}</strong>Area</div>
                      <div className="project-stat"><strong>{p.year}</strong>Year</div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      <StatsSection />
      <CTASection navigate={navigate} />
    </div>
  );
}

// ============================================================
// PAGE: BLOG / INSIGHTS
// ============================================================
function BlogPage({ navigate }) {
  const allPosts = [...SITE_DATA.blog, ...SITE_DATA.blog.map((b) => ({ ...b, id: b.id + 10, title: b.title + " (More)" }))];
  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">Home <span>›</span> <span>Insights</span></div>
          <h1>Ideas, Insights<br />&amp; Agriculture News</h1>
          <p>Stay informed with the latest trends, tips, and research from the world of sustainable farming.</p>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <AnimatedSection style={{ marginBottom: 40 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
              <h2 style={{ fontSize: "clamp(22px, 3vw, 32px)", color: "var(--green-primary)" }}>Latest ideas &amp; insights!</h2>
              <div style={{ display: "flex", gap: 8 }}>
                {["All", "Agriculture", "Technology", "Finance", "Urban Farming"].map((c) => (
                  <button key={c} style={{ padding: "6px 14px", borderRadius: 16, border: "1px solid var(--cream-dark)", background: c === "All" ? "var(--green-primary)" : "transparent", color: c === "All" ? "#fff" : "var(--text-mid)", fontSize: 13, cursor: "pointer", fontFamily: "var(--font-body)" }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="blog-grid" style={{ marginBottom: 40 }}>
            {SITE_DATA.blog.filter((b) => b.featured).map((b) => (
              <div className="blog-featured" key={b.id} style={{ cursor: "pointer" }}>
                <img src={b.img} alt={b.title} />
                <div className="blog-featured-overlay">
                  <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                    <span className="tag">{b.category}</span>
                    {b.tag && <span className="tag tag-yellow">{b.tag}</span>}
                  </div>
                  <p style={{ fontSize: 12, color: "rgba(255,255,255,0.6)", marginBottom: 8 }}>{b.date} · {b.author}</p>
                  <h3>{b.title}</h3>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {SITE_DATA.blog.filter((b) => !b.featured).map((b) => (
                <div className="blog-small-card" key={b.id}>
                  <div className="blog-small-img"><img src={b.img} alt={b.title} /></div>
                  <div className="blog-small-content">
                    <div className="blog-small-meta">{b.date} · {b.author}</div>
                    <h4>{b.title}</h4>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section on Blog */}
          <AnimatedSection style={{ marginTop: 60 }}>
            <h2 style={{ fontSize: "clamp(24px, 3vw, 36px)", marginBottom: 32 }}>Frequently Asked Questions</h2>
            <div className="faq-list">
              {SITE_DATA.faqs.map((f, i) => {
                const [open, setOpen] = useState(false);
                return (
                  <div className="faq-item" key={i}>
                    <button className={`faq-q${open ? " open" : ""}`} onClick={() => setOpen(!open)}>
                      {f.q}
                      <div className="icon">{open ? "−" : "+"}</div>
                    </button>
                    <div className={`faq-a${open ? " open" : ""}`}>{f.a}</div>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </section>

      <NewsletterSection />
    </div>
  );
}

// ============================================================
// PAGE: CONTACT
// ============================================================
function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", company: "", phone: "", farmSize: "", solutions: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setLoading(true);
    // EmailJS integration point - replace with actual service/template IDs
    // emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', form, 'YOUR_PUBLIC_KEY')
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div>
      <div className="page-hero">
        <div className="container">
          <div className="breadcrumb">Home <span>›</span> <span>Contact</span></div>
          <h1>Get In Touch<br />With Our Team</h1>
          <p>Just fill out the form and our global experts will be in touch right away with the right methods and price to help you!</p>
        </div>
      </div>

      <section className="section-pad">
        <div className="container">
          <div className="contact-grid">
            <AnimatedSection>
              <div className="contact-info-card">
                <h2>If you have any questions or you'd like to find out more about our services, please get in touch!</h2>
                <p>Our team of agronomists and farming experts are ready to help you transform your operation.</p>

                <div className="contact-detail">
                  <div className="contact-icon">📧</div>
                  <div>
                    <h5>Quick Contact</h5>
                    <p>{SITE_DATA.company.email}</p>
                    <p style={{ marginTop: 4 }}>{SITE_DATA.company.phone}</p>
                  </div>
                </div>
                <div className="contact-detail">
                  <div className="contact-icon">📍</div>
                  <div>
                    <h5>Our Location</h5>
                    <p>{SITE_DATA.company.address}</p>
                  </div>
                </div>
                <div className="contact-detail">
                  <div className="contact-icon">🕐</div>
                  <div>
                    <h5>Working Hours</h5>
                    <p>{SITE_DATA.company.hours}</p>
                  </div>
                </div>

                <div style={{ marginTop: 32, padding: "20px", background: "rgba(255,255,255,0.08)", borderRadius: 10 }}>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 6 }}>Follow us on social media</div>
                  <div style={{ display: "flex", gap: 12 }}>
                    {["🐦 Twitter", "📘 Facebook", "💼 LinkedIn"].map((s) => (
                      <div key={s} style={{ fontSize: 13, color: "rgba(255,255,255,0.8)", padding: "6px 12px", background: "rgba(255,255,255,0.1)", borderRadius: 6, cursor: "pointer" }}>{s}</div>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="contact-form-card">
                <h2>Send Us a Message</h2>
                <p>Fill in the details below and our experts will contact you shortly.</p>

                {submitted ? (
                  <div className="form-success" style={{ padding: 32, marginTop: 0 }}>
                    <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
                    <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Message Sent Successfully!</div>
                    <div style={{ fontSize: 14, color: "var(--text-light)" }}>Thank you for reaching out. Our team will get back to you within 24 hours.</div>
                  </div>
                ) : (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Your Name *</label>
                        <input placeholder="e.g. Rajan Patel" value={form.name} onChange={set("name")} />
                      </div>
                      <div className="form-group">
                        <label>Email Address *</label>
                        <input type="email" placeholder="e.g. rajan@farm.com" value={form.email} onChange={set("email")} />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Company Name</label>
                        <input placeholder="Your farm / company" value={form.company} onChange={set("company")} />
                      </div>
                      <div className="form-group">
                        <label>Phone Number</label>
                        <input placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={set("phone")} />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Farm Size (hectares)</label>
                        <select value={form.farmSize} onChange={set("farmSize")}>
                          <option value="">Select size</option>
                          <option>Under 10 hectares</option>
                          <option>10–50 hectares</option>
                          <option>50–200 hectares</option>
                          <option>200+ hectares</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Solutions Needed</label>
                        <select value={form.solutions} onChange={set("solutions")}>
                          <option value="">Select service</option>
                          {SITE_DATA.services.map((s) => <option key={s.id}>{s.title}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Message *</label>
                      <textarea rows={5} placeholder="Kindly provide enough information about your farm business..." value={form.message} onChange={set("message")} />
                    </div>
                    <button className="btn-primary" style={{ width: "100%", justifyContent: "center" }} onClick={handleSubmit} disabled={loading}>
                      {loading ? (
                        <span style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} />
                          Sending...
                        </span>
                      ) : "Submit Request →"}
                    </button>
                    <p style={{ fontSize: 12, color: "var(--text-light)", textAlign: "center", marginTop: 12 }}>
                      * Required fields. We'll respond within 24 hours.
                    </p>
                  </>
                )}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================================
// APP ROOT
// ============================================================
export default function TerafarmApp() {
  const [currentPage, setCurrentPage] = useState("home");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navigate = useCallback((page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const fn = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const pages = { home: HomePage, about: AboutPage, services: ServicesPage, projects: ProjectsPage, blog: BlogPage, contact: ContactPage };
  const PageComponent = pages[currentPage] || HomePage;

  return (
    <>
      <style>{globalStyles}</style>
      <TopBar />
      <Header currentPage={currentPage} navigate={navigate} />
      <main>
        <PageComponent navigate={navigate} />
      </main>
      <Footer navigate={navigate} />
      <button className={`scroll-top${showScrollTop ? " visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
    </>
  );
}
