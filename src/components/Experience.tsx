import { Building2, Calendar, ChevronRight } from 'lucide-react';

const experiences = [
  {
    title: 'Senior .NET Developer',
    company: 'Parkmont IT and Infra Pvt Ltd',
    location: 'Pune',
    period: '09/2024 – Present',
    description: [
      'Architected microservices in .NET Core and integrated Redis for high-performance solutions',
      'Developed scalable HRMS, CRM, and Parking Management Systems with real-time alerting',
      'Implemented biometric device integration using Interop.zkemkeeper for attendance tracking',
    ],
    projects: ['Parking Management System', 'HRMS', 'CRM modules', 'ERPNext customizations'],
    current: true,
  },
  {
    title: '.NET Developer',
    company: 'Vasundhara IT Pvt Ltd',
    location: 'Pune',
    period: '03/2022 – 09/2024',
    description: [
      'Delivered SCADA-based web and desktop solutions for industrial automation and data acquisition',
      'Automated data uploads via APIs with Windows services and socket communication',
      'Developed GPS-based vehicle tracking system using Redis and socket programming',
    ],
    projects: ['Unipro SCADA system', 'UniUploader service', 'VTS vehicle tracking', 'Siemens PLC integration'],
    current: false,
  },
];

const Experience = () => {
  return (
    <section id="experience" className="section-container">
      <div className="text-center mb-16">
        <span className="font-mono text-primary text-sm mb-4 block">{'// EXPERIENCE'}</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Work <span className="text-gradient">History</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Building enterprise-grade solutions across diverse industries
        </p>
      </div>

      <div className="relative">
        {/* Timeline Line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

        {experiences.map((exp, index) => (
          <div
            key={exp.company}
            className={`relative pl-8 md:pl-0 pb-12 last:pb-0 ${
              index % 2 === 0 ? 'md:pr-[calc(50%+2rem)] md:text-right' : 'md:pl-[calc(50%+2rem)]'
            }`}
          >
            {/* Timeline Dot */}
            <div
              className={`absolute left-0 md:left-1/2 w-4 h-4 rounded-full border-4 -translate-x-1/2 ${
                exp.current
                  ? 'bg-primary border-primary/30 animate-pulse'
                  : 'bg-background border-border'
              }`}
            />

            <div
              className={`card-gradient p-6 md:p-8 rounded-2xl border border-border hover:border-primary/30 transition-all ${
                index % 2 === 0 ? 'md:mr-0' : 'md:ml-0'
              }`}
            >
              {exp.current && (
                <span className="inline-block px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full mb-4">
                  Current Position
                </span>
              )}

              <h3 className="text-xl font-bold mb-2">{exp.title}</h3>

              <div className={`flex flex-wrap gap-4 text-sm text-muted-foreground mb-4 ${
                index % 2 === 0 ? 'md:justify-end' : ''
              }`}>
                <span className="flex items-center gap-1">
                  <Building2 className="w-4 h-4" />
                  {exp.company}, {exp.location}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {exp.period}
                </span>
              </div>

              <ul className={`space-y-2 mb-4 ${index % 2 === 0 ? 'md:text-left' : ''}`}>
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <ChevronRight className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className={`flex flex-wrap gap-2 ${index % 2 === 0 ? 'md:justify-end' : ''}`}>
                {exp.projects.map((project) => (
                  <span
                    key={project}
                    className="px-3 py-1 text-xs font-mono bg-secondary text-muted-foreground rounded-lg"
                  >
                    {project}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
