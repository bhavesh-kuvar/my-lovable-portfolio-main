import { Terminal, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="font-mono text-sm">Bhavesh Kuvar</span>
          </div>
          
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Built by Bhavesh kuvar © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
