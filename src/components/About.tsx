import { CheckCircle2 } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 animate-fade-in">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Me</span>
            <h2 className="mt-2 mb-4">Who I Am</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>
          
          <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a <span className="text-foreground font-semibold">Digital Marketing Specialist</span> with comprehensive expertise in SEO, SEM, SMM, Content Strategy, Web Design, and Web Development. My mission is to help businesses establish a powerful online presence and achieve measurable growth.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Throughout my career, I've successfully improved online visibility, increased organic traffic, and generated high-quality leads for multiple clients. I combine deep marketing knowledge with creativity and problem-solving skills to deliver results that matter.
            </p>
            
            <div className="grid md:grid-cols-2 gap-4 pt-6">
              {[
                "SEO & SEM Optimization",
                "Social Media Marketing",
                "Content Strategy & Creation",
                "Web Design & Development",
                "Data-Driven Marketing",
                "Lead Generation Campaigns"
              ].map((item, index) => (
                <div 
                  key={index} 
                  className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors animate-slide-in-left"
                  style={{ animationDelay: `${0.1 * index}s` }}
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
