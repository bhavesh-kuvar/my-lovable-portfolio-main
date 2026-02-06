import { ArrowDown, Github, Linkedin, Mail, MapPin, Phone, Download } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--primary)/0.15)_0%,_transparent_70%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Terminal-style greeting */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="font-mono text-sm text-primary">Available for opportunities</span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          Hi, I'm{' '}
          <span className="text-gradient">Bhavesh Kuvar</span>
        </h1>

        <div className="flex items-center justify-center gap-2 mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <span className="font-mono text-xl md:text-2xl text-muted-foreground">{'>'}</span>
          <h2 className="font-mono text-xl md:text-2xl text-foreground">
            .NET Full Stack Developer
          </h2>
          <span className="w-0.5 h-6 bg-primary animate-blink" />
        </div>

        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed animate-fade-in" style={{ animationDelay: '0.3s' }}>
          Results-driven developer with <span className="text-primary font-semibold">3.9+ years</span> of experience 
          designing scalable web and desktop applications. Expert in ASP.NET, .NET Core, 
          and microservices architecture.
        </p>

        {/* Contact Info */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-10 text-sm text-muted-foreground animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <a href="mailto:dptbhavesh@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Mail className="w-4 h-4" />
            dptbhavesh@gmail.com
          </a>
          <span className="hidden md:inline text-border">|</span>
          <a href="tel:+917219494279" className="flex items-center gap-2 hover:text-primary transition-colors">
            <Phone className="w-4 h-4" />
            +91 7219494279
          </a>
          <span className="hidden md:inline text-border">|</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Pune, India
          </span>
        </div>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 mb-12 animate-fade-in" style={{ animationDelay: '0.5s' }}>
          <a
            href="https://github.com/bhavesh-kuvar"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-secondary hover:bg-primary/20 border border-border hover:border-primary/50 transition-all group"
          >
            <Github className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a
            href="https://www.linkedin.com/in/bhavesh-kuvar/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-xl bg-secondary hover:bg-primary/20 border border-border hover:border-primary/50 transition-all group"
          >
            <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a
            href="mailto:dptbhavesh@gmail.com"
            className="p-3 rounded-xl bg-secondary hover:bg-primary/20 border border-border hover:border-primary/50 transition-all group"
          >
            <Mail className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: '0.6s' }}>
          <a
            href="#experience"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 transition-all glow-primary"
          >
            View My Work
          </a>
          <a
            href="/resume.pdf"
            download="Bhavesh_Kuvar_Resume.pdf"
            className="px-8 py-3 border border-border hover:border-primary/50 rounded-xl font-semibold transition-all hover:bg-primary/5 flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-border hover:border-primary/50 rounded-xl font-semibold transition-all hover:bg-primary/5"
          >
            Get In Touch
          </a>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-5 h-5 text-muted-foreground" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
