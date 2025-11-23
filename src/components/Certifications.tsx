import { Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const certifications = [
  "Google Ads Search Certification",
  "Google Ads Display",
  "HubSpot Inbound Marketing Certification",
  "Semrush SEO Fundamentals"
];

const Certifications = () => {
  return (
    <section id="certifications" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Achievements</span>
          <h2 className="mt-2 mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <Badge 
                key={index}
                variant="secondary"
                className="px-6 py-3 text-base hover:bg-primary hover:text-primary-foreground transition-colors cursor-default animate-scale-in"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <Award className="w-4 h-4 mr-2" />
                {cert}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
