import { 
  Search, 
  Share2, 
  PenTool, 
  Code, 
  TrendingUp, 
  Users, 
  Lightbulb, 
  Target 
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const skills = [
  { icon: Search, title: "SEO Analyst", color: "bg-blue-500" },
  { icon: Code, title: "Web Developer", color: "bg-green-500" },
  { icon: TrendingUp, title: "Digital Marketing", color: "bg-purple-500" },
  { icon: Share2, title: "SMM Marketer", color: "bg-pink-500" },
  { icon: PenTool, title: "Content Creator", color: "bg-orange-500" },
  { icon: Target, title: "Marketing Strategy", color: "bg-red-500" },
  { icon: Lightbulb, title: "Problem Solving", color: "bg-yellow-500" },
  { icon: Users, title: "Creativity", color: "bg-indigo-500" }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Expertise</span>
          <h2 className="mt-2 mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <Card 
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 animate-scale-in border-none"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 ${skill.color} rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">{skill.title}</h3>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
