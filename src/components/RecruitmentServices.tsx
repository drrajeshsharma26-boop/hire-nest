
import React from 'react';
import {
  Users,
  BriefcaseBusiness,
  UserCheck,
  Building2,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export const RecruitmentServices: React.FC = () => {
  const services = [
    {
      icon: Users,
      title: 'Recruitment Services',
      description:
        'Connect your business with suitable candidates through professional recruitment and hiring support.',
    },
    {
      icon: BriefcaseBusiness,
      title: 'Manpower Supply',
      description:
        'Manpower sourcing support for businesses looking to meet their workforce requirements.',
    },
    {
      icon: UserCheck,
      title: 'IT Recruitment',
      description:
        'Find IT professionals for technical roles across different skills and experience levels.',
    },
    {
      icon: Building2,
      title: 'Staffing Solutions',
      description:
        'Workforce sourcing support for organizations with project-based and ongoing staffing needs.',
    },
  ];

  return (
    <section
      id="recruitment"
      className="py-20 md:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 text-blue-800 text-sm font-semibold">
            Recruitment & Workforce Solutions
          </span>

          <h2 className="mt-5 text-3xl sm:text-4xl font-bold text-[#0c1e44] tracking-tight">
            Recruitment Agency & Manpower Supply Services in India
          </h2>

          <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
            HireNest Solution supports businesses with recruitment,
            manpower sourcing and staffing requirements. We help
            organizations connect with potential talent for their
            workforce needs.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group p-6 rounded-2xl border border-slate-200 bg-white hover:border-blue-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-blue-50 text-[#1a3875] group-hover:bg-[#0c1e44] group-hover:text-white transition-colors">
                  <Icon className="w-6 h-6" />
                </div>

                <h3 className="mt-5 text-lg font-bold text-[#0c1e44]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Benefits */}
        <div className="mt-12 rounded-2xl bg-[#f3f7fc] p-7 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">

            <div>
              <h3 className="text-2xl font-bold text-[#0c1e44]">
                Hiring Support for Growing Businesses
              </h3>

              <p className="mt-3 text-slate-600 leading-relaxed">
                Whether you need IT professionals or workforce sourcing
                support, connect with HireNest Solution to discuss your
                recruitment requirements.
              </p>
            </div>

            <div className="space-y-3">
              {[
                'Recruitment and candidate sourcing',
                'IT and technical hiring support',
                'Manpower sourcing requirements',
                'Staffing support for businesses',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0b1d44] text-white text-sm font-semibold hover:bg-[#142b60] transition-colors"
            >
              Discuss Your Hiring Requirements
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
