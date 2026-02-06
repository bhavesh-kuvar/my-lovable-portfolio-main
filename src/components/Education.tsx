import { GraduationCap, Award } from 'lucide-react';

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: "RCP's IMRD College, Shirpur",
    university: 'KBC NMU',
    year: '2022',
    score: '92.56%',
    highlight: true,
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: "KCE's MJ College, Jalgaon",
    university: 'KBC NMU',
    year: '2020',
    score: '79.86%',
    highlight: false,
  },
];

const Education = () => {
  return (
    <section id="education" className="section-container relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(var(--accent)/0.08)_0%,_transparent_50%)]" />
      
      <div className="relative z-10">
        <div className="text-center mb-16">
          <span className="font-mono text-primary text-sm mb-4 block">{'// EDUCATION'}</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Academic <span className="text-gradient">Background</span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div
              key={edu.degree}
              className={`card-gradient p-6 md:p-8 rounded-2xl border transition-all ${
                edu.highlight 
                  ? 'border-primary/30 glow-subtle' 
                  : 'border-border hover:border-primary/30'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-start gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                  edu.highlight ? 'bg-primary/20' : 'bg-secondary'
                }`}>
                  <GraduationCap className={`w-7 h-7 ${edu.highlight ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>

                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                    <h3 className="text-xl font-bold">{edu.degree}</h3>
                    {edu.highlight && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full w-fit">
                        <Award className="w-3 h-3" />
                        Distinction
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground mb-2">{edu.institution}</p>
                  <div className="flex flex-wrap gap-4 text-sm">
                    <span className="text-muted-foreground">{edu.university}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-muted-foreground">{edu.year}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className={edu.highlight ? 'text-primary font-semibold' : 'text-foreground font-medium'}>
                      {edu.score}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
