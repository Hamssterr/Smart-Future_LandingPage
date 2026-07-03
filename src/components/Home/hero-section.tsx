import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const trustItems = [
  "50+ Smart Products",
  "20+ Global Brands",
  "AI Powered Devices",
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/Image/hero-section.png"
          alt="Smart technology background"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Left blur/white overlay for text */}
        <div className="absolute inset-0 bg-linear-to-r from-background via-background/85 to-background/10" />

        {/* Optional dark/soft overlay */}
        <div className="absolute inset-0 bg-background/10" />
      </div>

      {/* Content */}
      <div className="relative z-10 grid min-h-screen w-full grid-cols-1 items-center px-4 sm:px-6 lg:grid-cols-2 lg:px-12 xl:px-20 2xl:px-28">
        {/* Left Content */}
        <div className="max-w-3xl text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" />
            FUTURE-READY SMART DEVICES
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
            Discover smart technology for modern living.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg lg:mx-0">
            Explore next-generation smart products designed to improve health,
            productivity, security, and everyday convenience.
          </p>

          <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Button
              render={<Link href="/product" />}
              nativeButton={false}
              size="lg"
              className="h-12 rounded-full px-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20 active:translate-y-0">
              Explore Products
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <Button
              render={<Link href="/service" />}
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-12 rounded-full bg-background/70 px-7 backdrop-blur transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/20 active:translate-y-0">
              Learn More
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            {trustItems.map((item) => (
              <div
                key={item}
                className="rounded-2xl border bg-background/60 px-4 py-3 shadow-sm backdrop-blur">
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Right side intentionally empty để ảnh hiện rõ */}
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}
