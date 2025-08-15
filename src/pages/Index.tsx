import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-hero flex items-center justify-center px-6">
      <main className="text-center max-w-4xl mx-auto">
        <div className="space-y-8">
          {/* Name */}
          <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-primary bg-clip-text text-transparent tracking-tight">
            Asma Gasmi
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light tracking-wide">
            Frontend Developer & Creative Coder
          </p>
          
          {/* CTA Button */}
          <div className="pt-8">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6">
              View My Projects
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;