import { Briefcase, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Experience = () => {
  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Journey</span>
          <h2 className="mt-2 mb-4">Work Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Card className="animate-slide-in-left hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Briefcase className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-2xl mb-2">Digital Marketing Intern</CardTitle>
                  <p className="text-muted-foreground font-medium">Quadcubes, Calicut</p>
                  <p className="text-sm text-muted-foreground">2024</p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[
                  "Executed successful Meta Ads lead-generation campaign for Aroosa, achieving significant ROI",
                  "Created compelling ad copies and creative content that drove engagement and conversions",
                  "Implemented comprehensive SEO and SMM strategies for multiple brands",
                  "Built and ranked personal portfolio website using advanced SEO techniques and Google Ads",
                  "Analyzed campaign data to optimize performance and maximize results"
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;
