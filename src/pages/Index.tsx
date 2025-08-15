import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-hero font-inter flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <main className="text-center max-w-5xl mx-auto w-full">
        <div className="space-y-12">
          {/* Name */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold bg-gradient-primary bg-clip-text text-transparent tracking-tight leading-none">
            Asma Gasmi
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-muted-foreground font-light tracking-wide max-w-3xl mx-auto">
            Frontend Developer & Creative Coder
          </p>
          
          {/* CTA Button */}
          <div className="pt-4">
            <Button variant="hero" size="lg" className="text-lg font-medium px-10 py-6 rounded-full">
              View My Projects
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;