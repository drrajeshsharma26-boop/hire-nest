
import React from 'react';

interface NoidaTrainingPageProps {
  onEnquireClick: () => void;
}

export function NoidaTrainingPage({
  onEnquireClick,
}: NoidaTrainingPageProps) {
  const trainingAreas = [
    {
      icon: '💻',
      title: 'IT Training in Noida',
      description:
        'Develop technical knowledge and practical skills through structured IT learning. Explore training options that support your professional and career goals.',
    },
    {
      icon: '📈',
      title: 'Digital Marketing Training',
      description:
        'Understand digital marketing concepts, online promotion, search engine optimization and skills used in the digital industry.',
    },
    {
      icon: '🎯',
      title: 'Career Development',
      description:
        'Improve professional skills, strengthen your knowledge and prepare for career opportunities through guided learning.',
    },
  ];

  const faqs = [
    {
      question: 'Does HireNest provide IT training in Noida?',
      answer:
        'HireNest provides IT training and professional skill development programs in Noida. Contact our team for current course availability and details.',
    },
    {
      question: 'Which training programs can I enquire about?',
      answer:
        'You can enquire about IT training, digital marketing training, project-based learning and career development programs offered by HireNest.',
    },
    {
      question: 'Who can join HireNest training programs?',
      answer:
        'Students, freshers and working professionals can contact HireNest to explore suitable learning programs based on their goals and current availability.',
    },
    {
      question: 'Does HireNest offer digital marketing training?',
      answer:
        'You can contact HireNest to learn about digital marketing training, available learning options and program details.',
    },
    {
      question: 'Where is HireNest located?',
      answer:
        'HireNest is based in Noida, Uttar Pradesh, India.',
    },
    {
      question: 'How can I contact HireNest?',
      answer:
        'You can contact HireNest by calling +91 8860670794 or emailing contact@hirenext.careers for training and enrolment enquiries.',
    },
  ];

  return (
    <>
      {/* Noida SEO Hero Section */}
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900 text-white">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="max-w-3xl">

            <p className="text-blue-200 font-semibold tracking-wider uppercase text-sm mb-4">
              HireNest Solution | Noida, Uttar Pradesh
            </p>

            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              IT Training in Noida to Build Your Career
            </h1>

            <p className="text-lg md:text-xl text-blue-100 leading-relaxed mb-8">
              Looking for practical IT training in Noida? HireNest
              Solution helps students and job seekers explore IT
              training, digital marketing, project-based learning
              and professional skill development to prepare for
              career opportunities.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={onEnquireClick}
                className="bg-white text-blue-900 px-7 py-3.5 rounded-xl font-bold hover:bg-blue-50 transition"
              >
                Enquire Now
              </button>

              <a
                href="#noida-courses"
                className="border border-white/50 text-white px-7 py-3.5 rounded-xl font-bold hover:bg-white/10 transition"
              >
                Explore Training
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-5xl mx-auto">

          <p className="text-blue-700 font-semibold uppercase tracking-wider text-sm mb-3">
            About HireNest
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Professional IT and Career Development Training in Noida
          </h2>

          <div className="space-y-4 text-slate-600 leading-8 text-lg">

            <p>
              HireNest Solution is a career development and skill
              assessment platform based in Noida, Uttar Pradesh.
              We focus on practical learning, professional skill
              development and career preparation for students,
              freshers and working professionals.
            </p>

            <p>
              Our learning approach emphasizes understanding
              concepts and applying knowledge through practical
              activities and project-based learning. Students can
              explore IT training, digital marketing and other
              professional development opportunities.
            </p>

            <p>
              If you are searching for IT training in Noida,
              HireNest can help you explore learning options
              according to your interests and career goals.
              Contact our team for current program details.
            </p>

          </div>
        </div>
      </section>

      {/* Training Programs */}
      <section
        id="noida-courses"
        className="bg-slate-50 py-16 md:py-20 px-6"
      >
        <div className="max-w-7xl mx-auto">

          <div className="text-center max-w-2xl mx-auto mb-12">

            <p className="text-blue-700 font-semibold uppercase tracking-wider text-sm mb-3">
              Explore Learning Opportunities
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              IT Training and Skill Development Programs
            </h2>

            <p className="text-slate-600 leading-7">
              Explore professional training and career-focused
              learning opportunities at HireNest Solution in Noida.
              Contact our team for current program details.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-6">

            {trainingAreas.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 shadow-sm border border-slate-200 hover:shadow-md transition"
              >
                <div className="text-3xl mb-4">
                  {item.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-7">
                  {item.description}
                </p>
              </div>
            ))}

          </div>

          <div className="text-center mt-10">

            <button
              onClick={onEnquireClick}
              className="bg-blue-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition"
            >
              Ask About Training Programs
            </button>

          </div>
        </div>
      </section>

      {/* Why HireNest */}
      <section className="py-16 md:py-20 px-6">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 text-center">
            Why Explore HireNest Training in Noida?
          </h2>

          <div className="grid sm:grid-cols-2 gap-5">

            {[
              'Practical and project-focused learning approach',
              'Professional skill development',
              'Career preparation and guidance',
              'Training options based on program availability',
              'Learning guidance for students and job seekers',
              'Noida-based business presence',
            ].map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-slate-50 p-5 rounded-xl"
              >
                <span className="text-green-600 font-bold text-xl">
                  ✓
                </span>

                <p className="text-slate-700 font-medium">
                  {item}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Nearby Areas */}
      <section className="bg-slate-50 py-14 px-6">
        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl font-bold text-slate-900 mb-5 text-center">
            HireNest Training Enquiries Around Noida
          </h2>

          <p className="text-slate-600 text-lg leading-8 text-center">
            HireNest is based in Noida, Uttar Pradesh. Students
            and job seekers from nearby areas can contact our
            team to enquire about available training programs
            and learning options.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mt-7">

            {[
              'Noida',
              'Greater Noida',
              'Ghaziabad',
              'Delhi NCR',
            ].map((area) => (
              <span
                key={area}
                className="bg-white border border-slate-200 rounded-full px-5 py-2.5 text-slate-700 font-semibold"
              >
                {area}
              </span>
            ))}

          </div>

        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-blue-50 py-14 px-6">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            Contact HireNest Solution in Noida
          </h2>

          <p className="text-slate-600 text-lg leading-8 mb-6">
            Want to know more about IT training, digital
            marketing courses or career development programs?
            Contact HireNest for available program details
            and enrolment information.
          </p>

          <p className="text-slate-700 font-semibold">
            Email:{' '}
            <a
              href="mailto:contact@hirenext.careers"
              className="text-blue-700 hover:underline"
            >
              contact@hirenext.careers
            </a>
          </p>

          <p className="text-slate-700 font-semibold mt-3">
            Phone:{' '}
            <a
              href="tel:+918860670794"
              className="text-blue-700 hover:underline"
            >
              +91 8860670794
            </a>
          </p>

          <div className="mt-8">
            <button
              onClick={onEnquireClick}
              className="bg-blue-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition"
            >
              Contact HireNest
            </button>
          </div>

        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">

          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Frequently Asked Questions About IT Training in Noida
          </h2>

          <div className="space-y-6">

            {faqs.map((faq, index) => (
              <div key={faq.question}>
                <h3 className="font-bold text-lg text-slate-900 mb-2">
                  {index + 1}. {faq.question}
                </h3>

                <p className="text-slate-600 leading-7">
                  {faq.answer}
                </p>
              </div>
            ))}

          </div>

          <div className="text-center mt-10">

            <button
              onClick={onEnquireClick}
              className="bg-blue-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition"
            >
              Enquire About Training
            </button>

          </div>

        </div>
      </section>
    </>
  );
}
