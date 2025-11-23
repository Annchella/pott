import { FolderKanban } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">My Work</span>
          <h2 className="mt-2 mb-4">Project</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>
        
        <div className="max-w-4xl mx-auto">
          <Card className="animate-scale-in border-dashed border-2">
            <CardContent className="p-12 text-center">
              <FolderKanban className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-2xl font-semibold mb-2">Project Coming Soon</h3>
              <p className="text-muted-foreground">
                Case studies and project showcases will be added here soon.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
