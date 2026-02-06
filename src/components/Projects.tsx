import { ExternalLink, Github, Lock, Key, Database, Car } from 'lucide-react';

const projects = [
  {
    title: 'Cryptography Tool',
    description: 'File encryption application for secure data protection using advanced cryptographic algorithms.',
    tech: ['C#', '.NET Framework', 'Windows Forms'],
    icon: Lock,
    type: 'Academic',
  },
  {
    title: 'Steganography Tool',
    description: 'Conceal documents within images for secure transmission using steganographic techniques.',
    tech: ['C#', '.NET Framework', 'Image Processing'],
    icon: Key,
    type: 'Academic',
  },
  {
    title: 'Hospital Management System',
    description: 'Comprehensive medical data handling and reporting system for healthcare facilities.',
    tech: ['ASP.NET', 'SQL Server', 'Crystal Reports'],
    icon: Database,
    type: 'Academic',
  },
  {
    title: 'GPS Vehicle Tracking (VTS)',
    description: 'Real-time GPS-based vehicle tracking system with Redis caching and socket programming.',
    tech: ['.NET Core', 'Redis', 'Socket Programming', 'PostgreSQL'],
    icon: Car,
    type: 'Professional',
  },
  {
    title: 'Unipro SCADA System',
    description: 'Industrial automation and data acquisition system for monitoring and control.',
    tech: ['ASP.NET', 'WPF', 'Modbus', 'PLC Integration'],
    icon: Database,
    type: 'Professional',
  },
  {
    title: 'DB Migration Tools',
    description: 'Postgres DB Compare Tool and MySQL to PostgreSQL Migration utility for automated schema migration.',
    tech: ['C#', 'PostgreSQL', 'MySQL', 'ADO.NET'],
    icon: Database,
    type: 'Academic',
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-container">
      <div className="text-center mb-16">
        <span className="font-mono text-primary text-sm mb-4 block">{'// PROJECTS'}</span>
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Featured <span className="text-gradient">Work</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          A selection of projects showcasing my technical expertise
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <div
            key={project.title}
            className="group card-gradient p-6 rounded-2xl border border-border hover:border-primary/30 transition-all hover:-translate-y-1 duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <project.icon className="w-6 h-6 text-primary" />
              </div>
              <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                project.type === 'Professional' 
                  ? 'bg-accent/10 text-accent' 
                  : 'bg-primary/10 text-primary'
              }`}>
                {project.type}
              </span>
            </div>

            <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 text-xs font-mono bg-secondary text-muted-foreground rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
