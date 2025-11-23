import { GraduationCap, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const education = [
  {
    icon: BookOpen,
    title: "Certificate in Digital Marketing",
    institution: "CDA Academy, Calicut",
    period: "Aug 2025 – Nov 2025",
    description: "Focused on SEO, SMM, content creation, and strategy development for building strong online presence."
  },
  {
    icon: GraduationCap,
    title: "Bachelor of Business Administration",
    institution: "M.G University",
    period: "Jul 2022 – Mar 2025",
    description: "Concentrated on marketing and management principles with emphasis on digital business strategies."
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Learning Path</span>
          <h2 className="mt-2 mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {education.map((edu, index) => {
            const Icon = edu.icon;
            return (
              <Card 
                key={index}
                className="animate-scale-in hover:shadow-lg transition-shadow"
                style={{ animationDelay: `${0.2 * index}s` }}
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl mb-2">{edu.title}</CardTitle>
                  <p className="text-primary font-medium">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.period}</p>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{edu.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
