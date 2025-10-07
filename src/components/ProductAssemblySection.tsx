import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const assemblySteps = [
  {
    progress: 0,
    title: "Frame Assembly",
    description:
      "Carbon fiber chassis provides unmatched strength-to-weight ratio",
  },
  {
    progress: 0.25,
    title: "Power Integration",
    description: "High-density battery cells with intelligent power management",
  },
  {
    progress: 0.5,
    title: "Sensor Array",
    description:
      "Multi-spectral cameras and LiDAR for 360° environmental awareness",
  },
  {
    progress: 0.75,
    title: "Flight System",
    description: "Precision motors with adaptive flight control algorithms",
  },
  {
    progress: 1,
    title: "Final Assembly",
    description: "Fully autonomous drone ready for deployment",
  },
];

export const ProductAssemblySection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const annotationsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !progressRef.current || !annotationsRef.current)
      return;

    // compute a dynamic scroll length based on viewport height so it's not an
    // unreasonably large hard-coded value which can feel like "infinite" scroll
    const totalScroll = Math.round(window.innerHeight * 2.5);

    // Get all step elements (skip the h2 title which is first child)
    const stepElements = Array.from(annotationsRef.current.children).filter(
      (_, i) => i > 0
    ) as HTMLElement[];

    // Hide all steps initially
    gsap.set(stepElements, { opacity: 0, x: -50 });

    const ctx = gsap.context(() => {
      // Pin the section for the duration of totalScroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: `+=${totalScroll}`,
        pin: true,
        scrub: 1,
        // For debugging
        // markers: true,
      });

      // Animate progress bar across the computed scroll length
      gsap.to(progressRef.current, {
        scaleX: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${totalScroll}`,
          scrub: 1,
        },
      });

      // Set up a master timeline for the step animations
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: `+=${totalScroll}`,
          scrub: 1,
        },
      });

      // Add each step to the timeline at its progress point
      stepElements.forEach((element, index) => {
        const step = assemblySteps[index];

        timeline.to(
          element,
          {
            opacity: 1,
            x: 0,
            duration: 0.1, // Duration within the timeline
            ease: "power2.out",
          },
          step.progress
        ); // Position in the timeline (0-1)
      });
    }, sectionRef.current);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background" />

      <div className="container mx-auto px-4 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Annotations */}
          <div ref={annotationsRef} className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold gradient-text mb-12">
              PRECISION ENGINEERING
            </h2>
            {assemblySteps.map((step, index) => (
              <div
                key={index}
                className="glass p-6 rounded-lg opacity-0 transition-all duration-500"
                data-step-index={index}
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full border-2 border-primary flex items-center justify-center">
                    <span className="text-primary font-orbitron font-bold">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="text-xl font-orbitron font-bold text-foreground">
                    {step.title}
                  </h3>
                </div>
                <p className="text-muted-foreground ml-11">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Right: Assembly Animation Placeholder */}
          <div className="relative">
            <div className="aspect-square glass-strong rounded-lg p-12 flex items-center justify-center">
              {/* Placeholder for 3D model or animation */}
              <div className="relative w-full h-full">
                <div className="absolute inset-0 border-4 border-primary/30 rounded-lg animate-pulse-glow" />
                <div className="absolute inset-8 border-2 border-primary/20 rounded-lg rotate-45" />
                <div className="absolute inset-16 border-2 border-primary/10 rounded-lg" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-primary/30 to-primary/10 rounded-lg glow" />
                  <p className="text-muted-foreground font-orbitron text-sm">
                    ASSEMBLY IN PROGRESS
                  </p>
                </div>
              </div>
            </div>

            {/* Progress indicator */}
            <div className="mt-6">
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div
                  ref={progressRef}
                  className="h-full bg-primary glow origin-left transform scale-x-0"
                />
              </div>
              <p className="text-sm text-muted-foreground font-orbitron mt-2 text-center">
                SCROLL TO ASSEMBLE
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
