const AnimatedBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[hsl(174,47%,9%)] via-[hsl(168,80%,20%)] to-[hsl(160,84%,25%)]" />
      
      {/* Floating Geometric Shapes */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/15 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }} />
      
      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(174,30%,15%,0.05)_1px,transparent_1px),linear-gradient(to_bottom,hsl(174,30%,15%,0.05)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
    </div>
  );
};

export default AnimatedBackground;
