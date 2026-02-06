import { Code2, Database, Server, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Code2,
    title: 'Full Stack Development',
    description: 'Web and desktop applications using .NET ecosystem',
  },
  {
    icon: Server,
    title: 'Microservices',
    description: 'Scalable architectures with .NET Core and Redis',
  },
  {
    icon: Database,
    title: 'Database Expert',
    description: 'SQL Server, PostgreSQL, MySQL optimization',
  },
  {
    icon: Zap,
    title: 'Real-time Systems',
    description: 'SCADA, socket programming, and IoT integration',
  },
];

const About = () => {
  return (
    <section id="about" className="section-container">
      <div className="text-center mb-16">
        <span className="font-mono text-primary text-sm mb-4 block">{'// ABOUT ME'}</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Professional <span className="text-gradient">Summary</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A passionate developer who transforms business requirements into elegant technical solutions
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-lg text-muted-foreground leading-relaxed">
            I'm a <span className="text-foreground font-semibold">results-driven .NET Full Stack Developer</span> with 
            over 3 years and 9+ months of experience in designing and deploying scalable applications.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            My expertise spans across <span className="text-primary">ASP.NET, .NET Core, C#, MVC, RESTful APIs</span>, and 
            microservices architecture. I excel at translating complex business requirements into robust technical solutions.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From <span className="text-foreground font-semibold">industrial SCADA systems</span> to 
            <span className="text-foreground font-semibold"> enterprise HRMS/CRM platforms</span>, I bring strong troubleshooting 
            abilities and effective communication skills to every project.
          </p>

          {/* Stats */}
          <div className="flex gap-8 pt-6">
            <div>
              <div className="text-4xl font-bold text-gradient">3.9+</div>
              <div className="text-sm text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient">10+</div>
              <div className="text-sm text-muted-foreground">Projects Delivered</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-gradient">92%</div>
              <div className="text-sm text-muted-foreground">MCA Score</div>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {highlights.map((item, index) => (
            <div
              key={item.title}
              className="card-gradient p-6 rounded-2xl border border-border hover:border-primary/30 transition-all group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
