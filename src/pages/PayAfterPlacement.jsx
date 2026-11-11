
import React, { useEffect, useState } from "react";

const SITE_URL = "https://hirenestsolutin.com";
const PAGE_URL = `${SITE_URL}/pay-after-placement`;
const WHATSAPP_NUMBER = "YOUR_WHATSAPP_NUMBER";

const courses = [
  { icon: "📊", name: "Data Analytics", skills: "Excel, SQL, Power BI, Python" },
  { icon: "💻", name: "Full Stack Development", skills: "HTML, CSS, React, Node.js" },
  { icon: "📢", name: "Digital Marketing", skills: "SEO, Google Ads, Social Media" },
  { icon: "🤖", name: "AI & Python", skills: "Python, AI Tools, Projects" },
];

const faqs = [
  {
    q: "What is Pay After Placement?",
    a: "Pay After Placement is a training payment model where eligible students pay the agreed training fee after meeting the placement conditions specified in their written agreement."
  },
  {
    q: "Do I need to pay the entire fee upfront?",
    a: "The program is designed to allow payment after placement, subject to the applicable eligibility and written agreement. Any other charges will be disclosed before enrolment."
  },
  {
    q: "Does HireNest guarantee a job?",
    a: "HireNest provides career guidance, practical training, interview preparation and placement assistance. Employment is subject to candidate performance and employer selection."
  },
  {
    q: "Which courses are available?",
    a: "Students can enquire about Data Analytics, Full Stack Development, Digital Marketing, AI and Python training."
  },
  {
    q: "Who can apply?",
    a: "Freshers, graduates, final-year students and individuals looking to switch careers can enquire about program eligibility."
  },
  {
    q: "When do I pay the training fee?",
    a: "Payment is due according to the written agreement, including the definition of placement, payment deadline and applicable conditions."
  }
];

export default function PayAfterPlacement() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "Data Analytics"
  });

  const [openFaq, setOpenFaq] = useState(0);

  // SEO: Title, Meta, Canonical, Open Graph and Schema
  useEffect(() => {
    document.title =
      "Pay After Placement Training in Noida | HireNest Solution";

    const setMeta = (name, content, property = false) => {
      const selector = property
        ? `meta[property="${name}"]`
        : `meta[name="${name}"]`;

      let tag = document.head.querySelector(selector);

      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(property ? "property" : "name", name);
        document.head.appendChild(tag);
      }

      tag.setAttribute("content", content);
    };

    setMeta(
      "description",
      "Join HireNest Solution's Pay After Placement training programs in Noida. Learn Data Analytics, Digital Marketing, Full Stack Development and AI with practical training and placement assistance."
    );

    setMeta(
      "keywords",
      "pay after placement training in Noida, pay when you get placed, pay after getting a job, job oriented courses in Noida, placement assistance, IT training in Noida"
    );

    setMeta("robots", "index, follow");
    setMeta("author", "HireNest Solution");

    setMeta("og:title", "Pay After Placement Training | HireNest Solution", true);
    setMeta(
      "og:description",
      "Learn job-ready skills and pay the agreed training fee after placement, subject to program terms.",
      true
    );
    setMeta("og:url", PAGE_URL, true);
    setMeta("og:type", "website", true);
    setMeta("og:site_name", "HireNest Solution", true);

    let canonical = document.querySelector('link[rel="canonical"]');

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = PAGE_URL;

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Pay After Placement Training in Noida",
      description:
        "Career-focused training programs with pay-after-placement payment arrangements.",
      url: PAGE_URL,
      publisher: {
        "@type": "Organization",
        name: "HireNest Solution",
        url: SITE_URL
      }
    };

    let schema = document.getElementById("pap-schema");

    if (!schema) {
      schema = document.createElement("script");
      schema.id = "pap-schema";
      schema.type = "application/ld+json";
      document.head.appendChild(schema);
    }

    schema.textContent = JSON.stringify(structuredData);

    return () => {
      schema.remove();
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (WHATSAPP_NUMBER === "YOUR_WHATSAPP_NUMBER") {
      alert("Please configure your WhatsApp number first.");
      return;
    }

    const message = `Hello HireNest Solution,

I want information about Pay After Placement training.

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Course: ${form.course}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* NAVIGATION */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b">
        <div className="max-w-7xl mx-auto px-5 py-4 flex justify-between items-center">
          <a href="/" className="text-2xl font-black">
            HireNest<span className="text-indigo-600">.</span>
          </a>

          <div className="hidden md:flex gap-8 text-sm font-semibold">
            <a href="#programs">Programs</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#why-us">Why HireNest</a>
            <a href="#faq">FAQs</a>
          </div>

          <a href="#apply"
            className="bg-indigo-600 text-white px-6 py-3 rounded-full font-bold">
            Apply Now →
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-indigo-950 to-indigo-800 text-white">
        <div className="absolute w-96 h-96 bg-purple-500/20 blur-3xl rounded-full -top-20 -right-20" />

        <div className="max-w-7xl mx-auto px-5 py-24 md:py-32 grid md:grid-cols-2 gap-14 items-center relative">

          <div>
            <span className="inline-block bg-white/10 border border-white/20 rounded-full px-5 py-2 text-sm font-semibold">
              🚀 Your Career. Your Opportunity.
            </span>

            <h1 className="text-4xl md:text-6xl font-black leading-tight mt-7">
              Learn Today.
              <span className="block text-indigo-300">Get Hired Tomorrow.</span>
              <span className="block">Pay After Placement.</span>
            </h1>

            <p className="text-indigo-100 text-lg mt-7 leading-relaxed">
              Don't let training fees stop your career.
              Learn in-demand IT and digital skills with practical
              training, career guidance and placement assistance.
              Pay the agreed training fee after placement,
              subject to program conditions.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a href="#apply"
                className="bg-white text-indigo-950 px-7 py-4 rounded-xl font-extrabold">
                Get Free Counselling →
              </a>

              <a href="#how-it-works"
                className="border border-white/30 px-7 py-4 rounded-xl font-bold">
                How It Works
              </a>
            </div>

            <div className="flex flex-wrap gap-5 mt-9 text-sm text-indigo-100">
              <span>✓ Practical Training</span>
              <span>✓ Career Guidance</span>
              <span>✓ Placement Assistance</span>
            </div>
          </div>

          <div className="bg-white text-slate-900 rounded-3xl p-8 md:p-10 shadow-2xl">
            <div className="text-6xl">🎯</div>

            <p className="text-indigo-600 font-bold uppercase text-sm mt-6">
              Pay After Placement Program
            </p>

            <h2 className="text-3xl font-black mt-3">
              Your Skills First.
              <br />Your Payment Later.
            </h2>

            <p className="text-slate-500 mt-4">
              Focus on building your career with job-oriented
              training and structured placement support.
            </p>

            <div className="space-y-4 mt-8">
              {[
                "Industry-oriented curriculum",
                "Practical projects",
                "Resume preparation",
                "Mock interviews",
                "Placement assistance"
              ].map(item => (
                <div key={item} className="flex gap-3 items-center">
                  <span className="bg-green-100 text-green-700 rounded-full w-7 h-7 flex items-center justify-center">
                    ✓
                  </span>
                  <span className="font-semibold">{item}</span>
                </div>
              ))}
            </div>

            <a href="#apply"
              className="block text-center bg-indigo-600 text-white rounded-xl py-4 mt-8 font-bold">
              Start Your Journey →
            </a>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-indigo-50">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <p className="text-indigo-600 font-bold uppercase text-sm">
            A Career-Focused Learning Model
          </p>

          <h2 className="text-3xl md:text-4xl font-black mt-4">
            Your Career Should Come First.
          </h2>

          <p className="text-slate-600 max-w-2xl mx-auto mt-5">
            Develop industry-relevant skills, work on practical
            projects and prepare for employment without an
            upfront full training fee under the agreed model.
          </p>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-24">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <p className="text-indigo-600 font-bold uppercase text-sm">
              Four Simple Steps
            </p>

            <h2 className="text-3xl md:text-4xl font-black mt-3">
              How Pay After Placement Works
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              ["01", "Register", "Apply for your preferred training program."],
              ["02", "Learn", "Build practical skills with projects and guidance."],
              ["03", "Get Interview Ready", "Prepare your resume and attend relevant interviews."],
              ["04", "Get Placed & Pay", "Pay the agreed fee after meeting the placement conditions."]
            ].map(([num, title, desc]) => (
              <div key={num}
                className="border border-slate-200 p-7 rounded-2xl hover:shadow-xl hover:border-indigo-400 transition">
                <div className="text-5xl font-black text-indigo-200">{num}</div>
                <h3 className="font-bold text-xl mt-5">{title}</h3>
                <p className="text-slate-500 mt-3 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMS */}
      <section id="programs" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-5">
          <div className="text-center mb-14">
            <p className="text-indigo-600 font-bold uppercase text-sm">
              Explore Our Programs
            </p>

            <h2 className="text-3xl md:text-4xl font-black mt-3">
              Choose Your Career Path
            </h2>

            <p className="text-slate-500 mt-4">
              Job-oriented training programs at HireNest Solution.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map(course => (
              <div key={course.name}
                className="bg-white p-7 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition">
                <div className="text-5xl">{course.icon}</div>
                <h3 className="font-extrabold text-xl mt-5">{course.name}</h3>
                <p className="text-slate-500 text-sm mt-3">{course.skills}</p>

                <a href="#apply"
                  className="block mt-7 text-center border border-indigo-600 text-indigo-600 rounded-xl py-3 font-bold hover:bg-indigo-600 hover:text-white">
                  Enquire Now →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY HIRENEST */}
      <section id="why-us" className="py-24">
        <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-14 items-center">
          <div>
            <p className="text-indigo-600 font-bold uppercase text-sm">
              Why Choose HireNest Solution?
            </p>

            <h2 className="text-3xl md:text-5xl font-black mt-4 leading-tight">
              Learn Skills That Move Your Career Forward.
            </h2>

            <p className="text-slate-500 mt-6 leading-relaxed">
              We combine practical learning, career preparation
              and recruitment-focused guidance to help students
              prepare for real-world opportunities.
            </p>

            <a href="#apply"
              className="inline-block bg-indigo-600 text-white px-7 py-4 rounded-xl mt-8 font-bold">
              Talk to Our Team →
            </a>
          </div>

          <div className="grid grid-cols-2 gap-5">
            {[
              ["🎓", "Practical Learning"],
              ["💼", "Placement Assistance"],
              ["🧑‍💻", "Live Projects"],
              ["🤝", "Career Guidance"]
            ].map(([icon, title]) => (
              <div key={title} className="bg-indigo-50 rounded-2xl p-7">
                <div className="text-4xl">{icon}</div>
                <h3 className="font-bold mt-5">{title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-indigo-700 text-white text-center">
        <div className="max-w-4xl mx-auto px-5">
          <h2 className="text-3xl md:text-5xl font-black">
            Stop Waiting for the Right Opportunity.
            Start Preparing for It.
          </h2>

          <p className="mt-6 text-indigo-100 text-lg">
            Take the first step towards your professional career
            with HireNest Solution.
          </p>

          <a href="#apply"
            className="inline-block bg-white text-indigo-800 px-8 py-4 rounded-xl font-extrabold mt-8">
            Apply Today →
          </a>
        </div>
      </section>

      {/* APPLICATION FORM */}
      <section id="apply"
        className="py-24 bg-gradient-to-br from-slate-950 to-indigo-950 text-white">

        <div className="max-w-6xl mx-auto px-5 grid md:grid-cols-2 gap-14 items-center">

          <div>
            <p className="text-indigo-300 uppercase font-bold text-sm">
              Free Career Counselling
            </p>

            <h2 className="text-4xl md:text-5xl font-black mt-5">
              Let's Build Your Career Together.
            </h2>

            <p className="text-indigo-100 mt-6 leading-relaxed">
              Share your details. Our team will contact you
              to discuss available courses, eligibility,
              training and placement assistance.
            </p>

            <div className="mt-8 space-y-4 text-indigo-100">
              <p>✓ Course information</p>
              <p>✓ Career guidance</p>
              <p>✓ Transparent fee agreement</p>
            </div>
          </div>

          <form onSubmit={handleSubmit}
            className="bg-white text-slate-900 rounded-3xl p-7 md:p-9">

            <h3 className="text-2xl font-black">Apply Now</h3>
            <p className="text-slate-500 text-sm mt-2">
              Get a callback from our team.
            </p>

            <div className="space-y-4 mt-7">
              <input required
                placeholder="Full Name"
                value={form.name}
                onChange={e => setForm({...form, name:e.target.value})}
                className="w-full border p-4 rounded-xl outline-none focus:border-indigo-600"
              />

              <input required type="tel"
                pattern="[0-9]{10}"
                placeholder="10 Digit Mobile Number"
                value={form.phone}
                onChange={e => setForm({...form, phone:e.target.value})}
                className="w-full border p-4 rounded-xl outline-none focus:border-indigo-600"
              />

              <input required type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={e => setForm({...form, email:e.target.value})}
                className="w-full border p-4 rounded-xl outline-none focus:border-indigo-600"
              />

              <select
                value={form.course}
                onChange={e => setForm({...form, course:e.target.value})}
                className="w-full border p-4 rounded-xl">
                {courses.map(c => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>

              <button type="submit"
                className="w-full bg-indigo-600 text-white p-4 rounded-xl font-extrabold hover:bg-indigo-700">
                Submit Application →
              </button>
            </div>

            <p className="text-xs text-slate-400 mt-5 text-center">
              By submitting, you agree to be contacted regarding this program.
            </p>
          </form>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24">
        <div className="max-w-3xl mx-auto px-5">
          <p className="text-indigo-600 font-bold text-center uppercase text-sm">
            Got Questions?
          </p>

          <h2 className="text-3xl md:text-4xl font-black text-center mt-3 mb-12">
            Frequently Asked Questions
          </h2>

          {faqs.map((faq, i) => (
            <div key={faq.q} className="border-b py-5">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                className="w-full flex justify-between items-center text-left font-bold text-lg gap-4">
                {faq.q}
                <span className="text-indigo-600 text-2xl">
                  {openFaq === i ? "−" : "+"}
                </span>
              </button>

              {openFaq === i && (
                <p className="text-slate-500 mt-4 leading-relaxed">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <a href="/" className="text-3xl font-black">
            HireNest<span className="text-indigo-400">.</span>
          </a>

          <p className="text-slate-400 mt-4">
            Building Skills. Connecting Careers.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-7 text-sm text-slate-300">
            <a href="/">Home</a>
            <a href="/courses">Courses</a>
            <a href="/contact">Contact</a>
            <a href="/privacy-policy">Privacy Policy</a>
          </div>

          <p className="text-slate-500 text-xs mt-8">
            © {new Date().getFullYear()} HireNest Solution. All Rights Reserved.
          </p>

          <p className="text-slate-600 text-xs mt-2">
            Pay-after-placement terms are subject to the signed agreement.
          </p>
        </div>
      </footer>

    </main>
  );
}
