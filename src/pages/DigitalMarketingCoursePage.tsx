import React, { useEffect, useRef } from 'react';
import { ArrowRight, BarChart3, BookOpen, CheckCircle2, Clock3, MapPin, Megaphone, Search, Target, TrendingUp } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { StudentEnquiry, StudentEnquiryHandle } from '../components/StudentEnquiry';
import { WhatsAppButton } from '../components/WhatsAppButton';

const PAGE_URL = 'https://www.hirenestsolution.com/digital-marketing-course-in-noida';
const PAGE_TITLE = 'Digital Marketing Course in Noida | HireNest Solution';
const PAGE_DESCRIPTION = 'Explore HireNest Solution’s 14-week digital marketing course in Noida. Learn SEO, Google Ads, Meta Ads, GA4, content strategy and campaign analytics through practical projects.';

const modules = [
  {
    number: '01',
    title: 'Digital Marketing Fundamentals',
    duration: '2 weeks',
    description: 'Understand customer journeys, audience personas, competitor research, positioning and marketing funnels.',
    practice: 'Create an audience persona and a go-to-market strategy document.',
    icon: Megaphone,
  },
  {
    number: '02',
    title: 'Search Engine Optimization (SEO)',
    duration: '3 weeks',
    description: 'Learn keyword research, search intent, on-page SEO, technical SEO, content planning and ethical link earning.',
    practice: 'Prepare a technical and content SEO audit for a website.',
    icon: Search,
  },
  {
    number: '03',
    title: 'Google Ads & Performance Marketing',
    duration: '3 weeks',
    description: 'Explore search campaigns, keyword match types, negative keywords, ad copy, bidding and conversion tracking.',
    practice: 'Plan and structure a Google Search campaign with a defined budget.',
    icon: Target,
  },
  {
    number: '04',
    title: 'Social Media & Meta Advertising',
    duration: '3 weeks',
    description: 'Study Meta Ads Manager, campaign structure, audience targeting, creative formats, Instagram and LinkedIn campaigns.',
    practice: 'Build a sample social advertising funnel and creative brief.',
    icon: TrendingUp,
  },
  {
    number: '05',
    title: 'GA4, Analytics & Growth Capstone',
    duration: '3 weeks',
    description: 'Understand GA4 events, Google Tag Manager, reporting, conversion rate optimization and A/B testing fundamentals.',
    practice: 'Present a growth audit with an analytics dashboard and improvement plan.',
    icon: BarChart3,
  },
];

const tools = [
  'Google Ads', 'Meta Ads Manager', 'Google Analytics 4', 'Google Search Console',
  'Google Tag Manager', 'SEMrush / Ahrefs', 'Mailchimp / Klaviyo', 'Canva', 'Hotjar',
];

const faqs = [
  {
    question: 'What is the duration of the digital marketing course at HireNest Solution?',
    answer: 'The Digital Marketing & Growth program listed by HireNest Solution is 14 weeks (approximately 3.5 months), with an indicative learning commitment of 10–12 hours per week.',
  },
  {
    question: 'What topics are covered in this digital marketing course in Noida?',
    answer: 'The curriculum covers digital marketing fundamentals, SEO, Google Ads, Meta and social media advertising, GA4 analytics, conversion rate optimization and a growth capstone project.',
  },
  {
    question: 'Is this course suitable for beginners?',
    answer: 'The program is described as beginner to professional level. Basic computer literacy and familiarity with web browsing and social media are useful; prior coding knowledge is not required.',
  },
  {
    question: 'Does the course include practical projects?',
    answer: 'Yes. The listed practical work includes an audience persona and go-to-market document, website SEO audit, paid campaign plan, social advertising funnel and analytics-led growth audit.',
  },
  {
    question: 'Can I attend digital marketing training online or offline?',
    answer: 'The published program format is Live Online & In-Person Labs. Contact the admissions team to confirm the current batch schedule and available mode.',
  },
  {
    question: 'Where is HireNest Solution located?',
    answer: 'The HireNest Solution website lists its training and admissions office at Office No. 303, B-44, Sector 63, Noida, Uttar Pradesh.',
  },
  {
    question: 'Will I get a job or placement after completing the course?',
    answer: 'Course completion does not guarantee a job. Ask the admissions team about the current career guidance, portfolio support and any placement-related services available for your batch.',
  },
  {
    question: 'How can I enquire about fees and upcoming batches?',
    answer: 'Use the enquiry form on this page or contact HireNest Solution by phone or WhatsApp to request the latest fees, syllabus and batch timings.',
  },
];

function updateMeta(name: string, content: string, attribute: 'name' | 'property' = 'name') {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }
  element.content = content;
}

function DigitalMarketingSeo() {
  useEffect(() => {
    document.title = PAGE_TITLE;
    updateMeta('description', PAGE_DESCRIPTION);
    updateMeta('robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    updateMeta('googlebot', 'index, follow');
    updateMeta('keywords', 'digital marketing course in Noida, digital marketing training Noida, SEO course Noida, Google Ads course, social media marketing course, performance marketing training');
    updateMeta('author', 'HireNest Solution');
    updateMeta('og:type', 'website', 'property');
    updateMeta('og:title', PAGE_TITLE, 'property');
    updateMeta('og:description', PAGE_DESCRIPTION, 'property');
    updateMeta('og:url', PAGE_URL, 'property');
    updateMeta('og:site_name', 'HireNest Solution', 'property');
    updateMeta('og:image', 'https://www.hirenestsolution.com/opengraph-image.png', 'property');
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', PAGE_TITLE);
    updateMeta('twitter:description', PAGE_DESCRIPTION);
    updateMeta('twitter:image', 'https://www.hirenestsolution.com/opengraph-image.png');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = PAGE_URL;

    const structuredData = [
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: 'Digital Marketing & Growth Course',
        description: PAGE_DESCRIPTION,
        url: PAGE_URL,
        inLanguage: 'en-IN',
        courseCode: 'DM-GROWTH-14W',
        educationalLevel: 'Beginner to Professional',
        timeRequired: 'P14W',
        provider: {
          '@type': 'Organization',
          name: 'HireNest Solution',
          url: 'https://www.hirenestsolution.com/',
        },
        hasCourseInstance: {
          '@type': 'CourseInstance',
          courseMode: ['Online', 'Onsite'],
          courseWorkload: 'PT10H-PT12H per week',
          location: {
            '@type': 'Place',
            name: 'HireNest Solution, Sector 63, Noida',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Office No. 303, B-44, Sector 63',
              addressLocality: 'Noida',
              addressRegion: 'Uttar Pradesh',
              addressCountry: 'IN',
            },
          },
        },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.hirenestsolution.com/' },
          { '@type': 'ListItem', position: 2, name: 'Digital Marketing Course in Noida', item: PAGE_URL },
        ],
      },
    ];

    let schemaScript = document.getElementById('digital-marketing-page-schema') as HTMLScriptElement | null;
    if (!schemaScript) {
      schemaScript = document.createElement('script');
      schemaScript.id = 'digital-marketing-page-schema';
      schemaScript.type = 'application/ld+json';
      document.head.appendChild(schemaScript);
    }
    schemaScript.textContent = JSON.stringify(structuredData);

    return () => {
      // Restore homepage canonical and title when navigating back to the home view.
      document.title = 'HireNest | IT Training & Career Development in Noida';
      const homeCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (homeCanonical) homeCanonical.href = 'https://www.hirenestsolution.com/';
      document.getElementById('digital-marketing-page-schema')?.remove();
    };
  }, []);

  return null;
}

export default function DigitalMarketingCoursePage() {
  const enquiryRef = useRef<StudentEnquiryHandle>(null);

  const scrollToEnquiry = () => {
    document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => enquiryRef.current?.focusForm(), 450);
  };

  useEffect(() => {
    enquiryRef.current?.setProgram('Digital Marketing');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <DigitalMarketingSeo />
      <Navbar onEnquireClick={scrollToEnquiry} onProgramsClick={() => window.location.assign('/#programs')} />

      <main className="flex-1">
        <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 text-sm text-slate-500">
          <ol className="flex flex-wrap items-center gap-2">
            <li><a href="/" className="hover:text-blue-700">Home</a></li>
            <li aria-hidden="true">/</li>
            <li className="text-slate-800" aria-current="page">Digital Marketing Course in Noida</li>
          </ol>
        </nav>

        <section className="relative overflow-hidden bg-[#071536] text-white">
          <div className="absolute inset-0 opacity-20" aria-hidden="true">
            <div className="absolute -right-20 -top-28 h-96 w-96 rounded-full bg-blue-500 blur-3xl" />
            <div className="absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-cyan-500 blur-3xl" />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8">
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-300/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-blue-200">
                <Megaphone className="h-4 w-4" /> HireNest Solution · Noida
              </p>
              <h1 className="mt-6 max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
                Digital Marketing Course in Noida
              </h1>
              <p className="mt-6 max-w-3xl text-lg sm:text-xl leading-relaxed text-slate-200">
                Learn SEO, Google Ads, Meta Ads, social media marketing and web analytics through a structured, practical digital marketing program.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button onClick={scrollToEnquiry} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 font-bold text-white shadow-lg hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-300">
                  Enquire about the course <ArrowRight className="h-5 w-5" />
                </button>
                <a href="https://wa.me/918860670794?text=Hello%20HireNest%20Solution%2C%20I%20want%20details%20about%20the%20Digital%20Marketing%20Course%20in%20Noida." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl border border-white/30 px-6 py-3.5 font-semibold text-white hover:bg-white/10">
                  Chat on WhatsApp
                </a>
              </div>
              <p className="mt-5 text-sm text-slate-300">For students, graduates, freshers and working professionals. No prior coding knowledge required.</p>
            </div>
            <div className="lg:col-span-4">
              <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm shadow-2xl">
                <p className="text-sm font-semibold uppercase tracking-wider text-blue-200">Program snapshot</p>
                <div className="mt-5 space-y-5">
                  <div className="flex items-center gap-4"><Clock3 className="h-6 w-6 text-cyan-300" /><div><p className="text-2xl font-bold">14 weeks</p><p className="text-sm text-slate-300">Approx. 3.5 months</p></div></div>
                  <div className="flex items-center gap-4"><BookOpen className="h-6 w-6 text-cyan-300" /><div><p className="text-xl font-bold">10–12 hours / week</p><p className="text-sm text-slate-300">Indicative learning commitment</p></div></div>
                  <div className="flex items-center gap-4"><MapPin className="h-6 w-6 text-cyan-300" /><div><p className="text-xl font-bold">Sector 63, Noida</p><p className="text-sm text-slate-300">Online and in-person labs</p></div></div>
                </div>
                <p className="mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-slate-300">Confirm current fees, batch dates, mode and availability with the admissions team.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Learn by doing</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#0c1e44]">Practical digital marketing training for real business goals</h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">Digital marketing combines search visibility, paid advertising, social media, content and analytics to help organizations reach relevant audiences and measure outcomes. This digital marketing training in Noida is structured to help learners understand how these channels work together—from researching an audience and planning a campaign to measuring traffic, leads and conversions.</p>
            <p className="mt-4 leading-8 text-slate-600">At HireNest Solution, the listed Digital Marketing &amp; Growth track covers search engine optimization, Google Ads, Meta advertising, Google Analytics 4, conversion rate optimization and a capstone growth audit. Learners work through practical briefs and campaign-planning exercises so they can build a portfolio of work to discuss in interviews or with prospective clients.</p>
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Course syllabus</p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-[#0c1e44]">What you will learn in the digital marketing course</h2>
              <p className="mt-4 text-slate-600">A five-module learning path spanning 14 weeks.</p>
            </div>
            <div className="mt-10 grid md:grid-cols-2 gap-5">
              {modules.map((module) => {
                const Icon = module.icon;
                return (
                  <article key={module.number} className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon className="h-5 w-5" /></span><div><p className="text-xs font-bold tracking-widest text-blue-700">MODULE {module.number}</p><h3 className="mt-1 text-lg font-bold text-[#0c1e44]">{module.title}</h3></div></div>
                      <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{module.duration}</span>
                    </div>
                    <p className="mt-5 leading-7 text-slate-600">{module.description}</p>
                    <p className="mt-4 rounded-xl bg-blue-50/70 p-4 text-sm leading-6 text-blue-950"><strong>Practical work:</strong> {module.practice}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Marketing toolkit</p>
              <h2 className="mt-3 text-3xl font-bold text-[#0c1e44]">Tools and platforms covered</h2>
              <p className="mt-4 leading-7 text-slate-600">Get familiar with commonly used platforms for search marketing, paid campaigns, analytics, creative work and email automation. Access to paid subscriptions or live advertising budgets should be confirmed before enrollment.</p>
              <div className="mt-6 flex flex-wrap gap-3">{tools.map((tool) => <span key={tool} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700">{tool}</span>)}</div>
            </div>
            <div className="rounded-3xl bg-[#071536] p-7 sm:p-9 text-white">
              <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">Hands-on outcomes</p>
              <h2 className="mt-3 text-2xl font-bold">Build work you can explain</h2>
              <ul className="mt-6 space-y-4 text-slate-200">
                {['Audience persona and go-to-market strategy document', 'Website keyword research and technical SEO audit', 'Google Search campaign structure and ad copy plan', 'Meta advertising funnel and creative brief', 'GA4 measurement plan and growth audit presentation'].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" /><span>{item}</span></li>)}
              </ul>
              <button onClick={scrollToEnquiry} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[#071536] hover:bg-blue-50">Ask for the detailed syllabus <ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Who can apply</p>
              <h2 className="mt-3 text-3xl font-bold text-[#0c1e44]">Who should consider this course?</h2>
              <p className="mt-4 leading-7 text-slate-600">The program is described as beginner to professional level. It may suit learners who want structured digital marketing skills and are ready to practise with campaign briefs, website audits and analytics exercises.</p>
            </div>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {['College students and recent graduates', 'Freshers exploring marketing careers', 'Business owners learning digital customer acquisition', 'Sales and marketing professionals', 'Content creators and freelancers', 'Career changers interested in digital growth'].map((item) => <div key={item} className="rounded-xl border border-slate-200 bg-white p-5 font-semibold text-slate-700"><CheckCircle2 className="mb-3 h-5 w-5 text-emerald-600" />{item}</div>)}
            </div>
            <p className="mt-6 text-sm text-slate-500">Suggested foundation: basic computer literacy, web browsing and social media familiarity. No coding is required for the listed track.</p>
          </div>
        </section>

        <section className="py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Career exploration</p>
            <h2 className="mt-3 text-3xl font-bold text-[#0c1e44]">Career paths related to digital marketing</h2>
            <p className="mt-4 max-w-3xl leading-7 text-slate-600">The skills covered can be relevant to entry-level and developing roles across organic search, paid media, content and marketing analytics. Actual job requirements vary by employer and experience.</p>
            <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {['Digital Marketing Executive', 'SEO Executive / Specialist', 'Social Media Executive', 'PPC / Paid Media Executive', 'Performance Marketing Associate', 'Marketing Analytics Associate'].map((role) => <div key={role} className="rounded-xl bg-blue-50 p-5 font-semibold text-[#0c1e44]">{role}</div>)}
            </div>
            <p className="mt-5 text-sm text-slate-500">Completing a course does not guarantee employment, salary or placement. Build a portfolio and verify each employer’s requirements.</p>
          </div>
        </section>

        <section className="bg-slate-50 py-16 sm:py-20" id="course-faq">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">FAQs</p>
            <h2 className="mt-3 text-3xl font-bold text-[#0c1e44]">Digital Marketing Course in Noida – FAQs</h2>
            <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6">
              {faqs.map((faq) => <details key={faq.question} className="group py-5"><summary className="cursor-pointer list-none pr-8 font-semibold text-[#0c1e44] marker:content-none focus:outline-none"><span className="flex items-center justify-between gap-4">{faq.question}<span className="text-2xl text-blue-700 transition-transform group-open:rotate-45" aria-hidden="true">+</span></span></summary><p className="mt-3 leading-7 text-slate-600">{faq.answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="bg-[#071536] py-14 text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">Enquire about the Digital Marketing Course in Noida</h2>
            <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-300">Ask the HireNest admissions team for the latest fees, syllabus, upcoming batch dates and available learning mode.</p>
            <button onClick={scrollToEnquiry} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-3.5 font-bold text-white hover:bg-emerald-600">Send an enquiry <ArrowRight className="h-5 w-5" /></button>
          </div>
        </section>

        <StudentEnquiry ref={enquiryRef} />
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
