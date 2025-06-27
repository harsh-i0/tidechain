import React, { useState } from "react";
import { Moon, ChevronDown, ChevronUp } from "lucide-react";

export default function PartnerForm() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState(0);
  const [openSection, setOpenSection] = useState(null);

  const faqs = [
    {
      question: "This is a frequently asked question?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Tellus eget consequat tortor odio maecenas cursus leo dui.",
    },
    {
      question: "Another important question?",
      answer:
        "Pulvinar quam sit quam feugiat laoreet morbi tellus dui massa.",
    },
    {
      question: "This is a very long frequently asked question?",
      answer:
        "Detailed answer with useful information for users about this FAQ.",
    },
    {
      question: "This is a frequently asked question?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Tellus eget consequat tortor odio maecenas cursus leo dui. Pulvinar quam sit quam feugiat laoreet morbi tellus dui massa.",
    },
    {
      question:
        "This is a very long frequently asked question about our services with more than one line?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Tellus eget consequat tortor odio maecenas cursus leo dui. Pulvinar quam sit quam feugiat laoreet morbi tellus dui massa.",

    },
    {
      question: "This is a question?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Tellus eget consequat tortor odio maecenas cursus leo dui. Pulvinar quam sit quam feugiat laoreet morbi tellus dui massa.",

    },
    {
      question: "This is a question?",
      answer:
        "Lorem ipsum dolor sit amet consectetur. Tellus eget consequat tortor odio maecenas cursus leo dui. Pulvinar quam sit quam feugiat laoreet morbi tellus dui massa.",

    },
  ];

  const footerSections = [
    {
      title: "Platform",
      links: [
        "Chat & Messaging",
        "Voice & Video Calls",
        "---Features---",
        "Chat Moderation",
        "Notifications",
        "Analytics & Insights",
        "Multi-Tenant Chat",
        "---Integration Methods---",
        "UI Kits",
        "SDKs & APIs",
      ],
    },
    {
      title: "Solutions",
      links: [
        "Social Community",
        "Marketplace",
        "Healthcare",
        "Education",
        "Virtual Events",
        "On-Demand Service",
        "Dating Apps",
        "Gaming",
        "---By Org Type---",
        "Enterprise",
        "Startups",
      ],
    },
    {
      title: "Developers",
      links: [
        "React", "Angular", "Vue", "iOS Swift", "Android Kotlin", "Android Java",
        "React Native", "Ionic/Capacitor", "WordPress", "Laravel/PHP", "Flutter", "Next.js",
        "---Documentation---", "Product Updates", "Tutorials", "Open-source Apps", "Glossary",
      ],
    },
    {
      title: "Resources",
      links: [
        "Customer stories",
        "Blog",
        "Give feedback",
        "Community forum",
        "Help center",
        "Partners",
      ],
    },
    {
      title: "Competitors",
      links: ["SendBird", "GetStream", "AppLozic", "Twilio", "PubNub"],
    },
    {
      title: "Company",
      links: ["About us", "Careers", "Partners", "Pricing", "Chat with us"],
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0a0116] via-[#1b0833] to-[#12021f] text-white pt-20 overflow-hidden">
      {/*🔹 Glowing Background Elements */}
      {/* Circle 1 – Visible Always */}
      <div className="absolute w-[300px] h-[300px] bg-purple-500 rounded-full blur-[120px] opacity-20 top-0 left-[50%] transform -translate-x-1/2 z-0"></div>

      {/* Circle 2 – Visible Always */}
      <div className="absolute w-[280px] h-[280px] rounded-full top-[15%] left-[1%] z-0"
        style={{
          background: "linear-gradient(to bottom, rgb(187, 109, 37), rgb(128, 44, 184))",
          boxShadow: "0 0 100px 30px rgba(96, 75, 255, 0.3)",
          filter: "blur(2px)",
          opacity: 0.9
        }}></div>

      {/* Circle 3 – Always visible */}
      <div className="absolute w-[120px] h-[120px] rounded-full top-[2%] right-[10%] z-0"
        style={{
          background: "linear-gradient(to bottom, rgb(93, 49, 175), rgb(111, 135, 165))",
          boxShadow: "0 0 100px 30px rgba(96, 75, 255, 0.3)",
          filter: "blur(3px)",
          opacity: 0.8
        }}>
      </div>


      {/* Circle 4 – Only on md and above */}
      <div className="hidden md:block absolute w-[200px] h-[200px] rounded-full top-[18%] right-[-30px] z-0"
        style={{
          background: "linear-gradient(to bottom, rgb(144, 61, 155), #1a112d)",
          boxShadow: "0 0 100px 30px rgba(149, 145, 179, 0.3)",
          filter: "blur(2px)",
          opacity: 0.85
        }}></div>

      {/* Circle 5 – Only on md and above */}
      <div className="hidden md:block absolute w-[100px] h-[100px] rounded-full top-[8%] left-[6%] z-0"
        style={{
          background: "linear-gradient(to bottom, rgb(138, 41, 194), #1a112d)",
          boxShadow: "0 0 100px 30px rgba(96, 75, 255, 0.3)",
          filter: "blur(2px)",
          opacity: 0.85
        }}></div>

      {/* 🔹 Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md text-white shadow-md z-50 px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-sans   ">comet<span className="text-purple-500">chat</span></div>
        <div className="hidden md:flex flex-1 justify-center gap-6 font-sans font-medium">
          <a href="#" className="hover:text-purple-400">Platform</a>
          <a href="#" className="hover:text-purple-400">Developers</a>
          <a href="#" className="hover:text-purple-400">Solutions</a>
          <a href="#" className="hover:text-purple-400">Resources</a>
          <a href="#" className="hover:text-purple-400">Pricing</a>
        </div>
        <div className="hidden md:flex gap-4 items-center">
          <button className="hover:text-purple-400 text-sm font-medium">Log in</button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-1.5 rounded text-sm font-medium">Schedule a demo</button>
        </div>
        <div className="md:hidden flex items-center gap-4">
          <button className="hover:text-purple-400 text-sm font-medium">Log in</button>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-purple-400 focus:outline-none">
            <Moon size={22} />
          </button>
        </div>
      </nav>

      {/* 🔹 Mobile Nav Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-[#0e0b1a] px-6 py-6 flex flex-col gap-4 text-sm font-medium z-40 shadow-lg rounded-b-lg transition-all duration-300">
          <a href="#" className="hover:text-purple-400">Platform</a>
          <a href="#" className="hover:text-purple-400">Developers</a>
          <a href="#" className="hover:text-purple-400">Solutions</a>
          <a href="#" className="hover:text-purple-400">Resources</a>
          <a href="#" className="hover:text-purple-400">Pricing</a>
          <button className="hover:text-purple-400 text-left">Log in</button>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-1.5 rounded">Schedule a demo</button>
        </div>
      )}




      {/* 🔹 Hero + Partner Form Section */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center gap-12 px-6 py-20 min-h-screen">
        <div className="text-left md:text-left max-w-xl">
          <h1 className="text-3xl md:text-5xl font-sans mb-4">Join the <span className="text-purple-400">CometChat</span> partner universe</h1>
          <p className="text-gray-300 font-sans">Create value for your clients, leveraging our world-class technology. Partner with us and grow your business!</p>
        </div>
        <div className="backdrop-blur-md bg-white/10 md:bg-[#b78ce3]/20 w-full max-w-md p-8 rounded-lg shadow-lg">
          <h2 className="text-2xl font-semibold mb-6 text-center">Become a Partner</h2>
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Full Name</label>
              <input type="text" placeholder="Enter your name" className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Email Address</label>
              <input type="email" placeholder="Enter your email" className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Company Name</label>
              <input type="text" placeholder="Enter company name" className="w-full px-4 py-2 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500" />
            </div>
            <button type="submit" className="w-full mt-4 bg-purple-700 hover:bg-purple-800 text-white font-semibold py-2 px-4 rounded">Submit Application</button>
          </form>
        </div>
      </div>

      {/* 🔹 Scrolling Logos Section */}
      <section className="relative z-10 bg-[#060212] py-10 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="hidden md:flex flex-wrap justify-center md:justify-between items-center gap-8">
            <img src="/logos/awss.png" alt="AWS" className="h-6 md:h-8" />
            <img src="/logos/10.png" alt="10X" className="h-10 md:h-12" />
            <img src="/logos/microsoft.png" alt="Microsoft" className="h-10 md:h-16" />
            <img src="/logos/nasscom.png" alt="NASSCOM" className="h-6 md:h-8" />
            <img src="/logos/techstars.png" alt="Techstars" className="h-6 md:h-8" />
            <img src="/logos/teknopoint.png" alt="Tekno Point" className="h-6 md:h-8" />
            <img src="/logos/cisco.png" alt="Cisco" className="h-6 md:h-8" />
          </div>
          <div className="md:hidden mt-4 relative h-16 overflow-hidden bg-[#0b0318] rounded-md">
            <div className="absolute animate-marquee whitespace-nowrap flex gap-8 items-center px-4">
              {/* Repeat logos for loop effect */}
              {[...Array(2)].flatMap(() => (
                <>
                  <img src="/logos/awss.png" alt="AWS" className="h-6" />
                  <img src="/logos/10.png" alt="10X" className="h-6" />
                  <img src="/logos/microsoft.png" alt="Microsoft" className="h-6" />
                  <img src="/logos/nasscom.png" alt="NASSCOM" className="h-6" />
                  <img src="/logos/techstars.png" alt="Techstars" className="h-6" />
                  <img src="/logos/teknopoint.png" alt="Tekno Point" className="h-6" />
                  <img src="/logos/cisco.png" alt="Cisco" className="h-6" />
                </>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* 🔹 Partner Section */}
      <section className="bg-black text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="mb-10 text-left">
            <p className="text-[#f97316] font-semibold mb-2">Be a partner</p>
            <h2 className="text-3xl md:text-4xl font-bold">CometChat partner advantages</h2>
          </div>

          {/* Grid of Advantages */}
          <div className="grid md:grid-cols-3 gap-10">
            {/* Card */}
            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">🪙</div>
              <div>
                <h3 className="font-semibold text-lg">Free credits</h3>
                <p className="text-sm text-gray-300">Empowering partners to scale.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">💰</div>
              <div>
                <h3 className="font-semibold text-lg">Revenue share</h3>
                <p className="text-sm text-gray-300">Get monthly recurring revenues when you refer clients.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">👨‍🏫</div>
              <div>
                <h3 className="font-semibold text-lg">Training and mentoring sessions</h3>
                <p className="text-sm text-gray-300">Enabling partners to deliver the best experience.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">🧪</div>
              <div>
                <h3 className="font-semibold text-lg">Special developer access</h3>
                <p className="text-sm text-gray-300">Get an all-access account to build unlimited PoCs for your clients.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">⚡</div>
              <div>
                <h3 className="font-semibold text-lg">Reduced time</h3>
                <p className="text-sm text-gray-300">Deliver your products much faster with our partners’ programs.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">➕</div>
              <div>
                <h3 className="font-semibold text-lg">Value addition to your users</h3>
                <p className="text-sm text-gray-300">We need a 2 line text here.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">📚</div>
              <div>
                <h3 className="font-semibold text-lg">Knowledge sessions</h3>
                <p className="text-sm text-gray-300">Access to product and market sessions.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">🛠️</div>
              <div>
                <h3 className="font-semibold text-lg">On-demand support</h3>
                <p className="text-sm text-gray-300">Technical assistance for implementation.</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="text-orange-500 text-xl">💼</div>
              <div>
                <h3 className="font-semibold text-lg">Significant passive income</h3>
                <p className="text-sm text-gray-300">We need a 2 line text here.</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 🔹 Program Section */}
      <section className="bg-white text-black py-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Heading */}
          <div className="text-left mb-16">
            <p className="text-indigo-600 font-medium mb-2">Our programs</p>
            <h2 className="text-3xl md:text-4xl font-bold">Types of partnerships programs</h2>
          </div>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-12">

            {/* Affiliate partner */}
            <div className="text-left">
              <div className="flex justify-left mb-4">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xl">
                  🅿️
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2">Affiliate partner program</h3>
              <p className="text-gray-600 text-sm">
                Bring value to your customers with a world-class in-app messaging tool that increases user-to-user engagement and retention. Get incentivized for referring CometChat to any of your customers.
              </p>
            </div>

            {/* Technology partner */}
            <div className="text-left">
              <div className="flex justify-left mb-4">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xl">
                  🧩
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2">Technology partner program</h3>
              <p className="text-gray-600 text-sm">
                Development teams can use our plug and play solution to build top class chat solutions for their clients using our SDKs and APIs. It's simple, safe and secure!
              </p>
            </div>

            {/* Start-up growth */}
            <div className="text-left">
              <div className="flex justify-left mb-4">
                <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-xl">
                  🚀
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2">Start up growth program</h3>
              <p className="text-gray-600 text-sm">
                We help incubators, accelerators, co-working space that foster an ecosystem of start-ups. This program also enables VCs to accelerate the growth of their portfolio companies.
              </p>
            </div>

          </div>
        </div>
      </section>





      {/* 🔹 FAQ Section */}
      <section className="bg-white text-black py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-orange-500 font-semibold mb-2">FAQ's</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-10">We want to help you with all your doubts</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-[#f3f3f3] rounded-lg px-6 py-4 cursor-pointer shadow-sm"
                onClick={() => toggleFAQ(index)}
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-semibold">{faq.question}</h3>
                  {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
                {openIndex === index && <p className="text-gray-700 mt-2">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="relative bg-black text-white py-28 px-6 overflow-hidden text-center">
        {/* Background Stars */}
        <div className="absolute inset-0 bg-black z-0">
          {/* Optional starfield animation could go here */}
        </div>

        {/* Left Gradient Planet */}
        <div className="absolute top-[-60px] left-[-100px] w-[300px] h-[300px] bg-pink-400 rounded-full blur-2xl opacity-90 z-0"></div>

        {/* Right Gradient Planet */}
        <div className="absolute bottom-[-40px] right-[-60px] w-[200px] h-[200px] bg-gradient-to-br from-orange-400 to-purple-700 rounded-full blur-2xl opacity-90 z-0"></div>

        {/* Main Content */}
        <div className="relative z-10 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-semibold mb-4">Get started for free</h2>
          <p className="text-gray-300 mb-8">
            Build and test for as long as you need. <br />
            Pick a plan when you're ready.
          </p>
          <div className="flex justify-center gap-4">
            <button className="bg-white text-black px-6 py-2 rounded-md font-medium hover:bg-gray-200 transition">Start free trial</button>
            <button className="bg-purple-600 text-white px-6 py-2 rounded-md font-medium hover:bg-purple-700 transition">Schedule a demo</button>
          </div>
        </div>
      </section>



      {/* 🔹 Footer with Mobile Dropdowns */}
      <footer className="bg-black text-gray-400 px-6 py-16">
        <div className="max-w-7xl mx-auto space-y-6 md:grid md:grid-cols-6 md:space-y-0 gap-12">
          {footerSections.map((section, idx) => (
            <div key={idx}>
              <div className="flex items-center justify-between md:block cursor-pointer" onClick={() => toggleSection(idx)}>
                <h4 className="text-white font-semibold mb-4 text-sm text-indigo-400">{section.title}</h4>
                <span className="md:hidden">
                  {openSection === idx ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </span>
              </div>
              <ul className={`space-y-2 text-sm md:block ${openSection === idx ? "block" : "hidden"} md:!block`}>
                {section.links.map((link, i) =>
                  link.startsWith("---") ? (
                    <li key={i} className="mt-3 text-xs uppercase text-gray-500">{link.replaceAll("-", "")}</li>
                  ) : (
                    <li key={i}>{link}</li>
                  )
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-gray-700 pt-6 text-sm flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500">2023 © CometChat</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Terms of Use</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Facebook</a>
            <a href="#" className="hover:text-white">LinkedIn</a>
            <a href="#" className="hover:text-white">Instagram</a>
            <a href="#" className="hover:text-white">Twitter</a>
            <a href="#" className="hover:text-white">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
