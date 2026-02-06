const skillCategories = [
  {
    title: 'Languages',
    skills: ['C#', 'VB.NET', 'LINQ', 'Python', 'JavaScript', 'C++'],
  },
  {
    title: 'Frameworks & Technologies',
    skills: ['ASP.NET', '.NET Core', 'MVC', 'ADO.NET', 'Entity Framework', 'Web API', 'Windows Forms', 'WPF', 'Docker'],
  },
  {
    title: 'Databases',
    skills: ['MS SQL Server', 'PostgreSQL', 'MySQL', 'Redis', 'MS Access'],
  },
  {
    title: 'Tools & DevOps',
    skills: ['Visual Studio', 'Git/GitHub', 'SVN', 'PGAdmin', 'SQLYog', 'AWS (Basic)'],
  },
  {
    title: 'Reporting & Communication',
    skills: ['Crystal Reports', 'RDLC', 'Stimulsoft', 'TCP/IP', 'Modbus', 'PLC', 'Serial'],
  },
  {
    title: 'Core Competencies',
    skills: ['Microservices', 'REST APIs', 'Multithreading', 'Real-time Processing', 'IoT Integration', 'SCADA'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-container relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--primary)/0.08)_0%,_transparent_50%)]" />
      
      <div className="relative z-10">
        <div className="text-center mb-16">
          <span className="font-mono text-primary text-sm mb-4 block">{'// TECH STACK'}</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Skills & <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building robust enterprise applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="card-gradient p-6 rounded-2xl border border-border hover:border-primary/30 transition-all group"
            >
              <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary" />
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm font-mono bg-secondary/50 text-muted-foreground rounded-lg border border-border/50 hover:border-primary/30 hover:text-primary transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className="mt-12 text-center">
          <h3 className="font-semibold mb-6 text-muted-foreground">Certifications</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['Cyber Forensics and IT Management', 'AWS (Basic)'].map((cert) => (
              <span
                key={cert}
                className="px-4 py-2 bg-primary/10 text-primary rounded-full font-medium text-sm border border-primary/20"
              >
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
