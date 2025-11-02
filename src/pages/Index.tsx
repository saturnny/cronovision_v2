import AnimatedBackground from "@/components/AnimatedBackground";
import UploadForm from "@/components/UploadForm";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <AnimatedBackground />
      
      <main className="relative z-10 w-full">
        <UploadForm />
      </main>

      <footer className="relative z-10 mt-8 text-center text-sm text-muted-foreground/80 animate-fade-in" style={{ animationDelay: "0.6s" }}>
        CronoVision © 2025 — Powered by Timenow
      </footer>
    </div>
  );
};

export default Index;
