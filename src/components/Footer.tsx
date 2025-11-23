import { Mail, Phone, Linkedin, Instagram, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">Rouf Noushad</h3>
            <p className="text-background/80">
              Digital Marketing Specialist & SEO Analyst
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-background/80">
              <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
              <li><a href="#skills" className="hover:text-primary transition-colors">Skills</a></li>
              <li><a href="#experience" className="hover:text-primary transition-colors">Experience</a></li>
              <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex flex-col gap-3 text-background/80">
              <a href="mailto:roufofficialcda@gmail.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                <span className="text-sm">roufofficialcda@gmail.com</span>
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                <span className="text-sm">Contact</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Linkedin className="w-4 h-4" />
                <span className="text-sm">LinkedIn</span>
              </a>
              <a href="https://instagram.com/rouf_hq" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Instagram className="w-4 h-4" />
                <span className="text-sm">@rouf_hq</span>
              </a>
              <a href="https://roufclicks.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">roufclicks.com</span>
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-background/20 text-center text-background/60 text-sm">
          <p>© 2025 Rouf Noushad. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
