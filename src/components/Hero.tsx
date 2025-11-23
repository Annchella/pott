import React, { useState } from "react";
import { Mail, Phone, Linkedin, Instagram, MapPin, ExternalLink, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroImage from "@/assets/rouf.jpg";

// Replace these with your real links
const LINKS = {
  email: "roufofficialcda@gmail.com",
  phone: "+919876543210",
  linkedin: "https://www.linkedin.com/in/rouf-noushad/",
  instagram: "https://www.instagram.com/rouf_hq/",
  website: "https://roufclicks.com",
};

const Hero = () => {
  const [copied, setCopied] = useState(false);

  const handleMailTo = () => {
  // 1. Try to scroll to the contact section
  const contactSection = document.getElementById("contact");
  if (contactSection) {
    contactSection.scrollIntoView({ behavior: "smooth" });
    return;
  }

  // 2. Fallback: open email client
  const email = "roufofficialcda@gmail.com"; // your real email
  const subject = encodeURIComponent("Project Inquiry");
  const body = encodeURIComponent("Hi Rouf,\n\nI'd like to discuss a project...");
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
};


  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      // fallback: open mail client
      handleMailTo();
    }
  };

  const handleCall = () => {
    window.open(`https://wa.me/918590468720?text=Hi%20Rouf,%20I%20want%20to%20discuss%20a%20project.`, "_blank");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/15 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-20 left-10 animate-float">
        <div className="w-20 h-20 border-2 border-primary/30 rounded-lg rotate-12" />
      </div>
      <div className="absolute bottom-32 right-20 animate-float" style={{ animationDelay: "1s" }}>
        <div className="w-16 h-16 bg-primary/10 rounded-full" />
      </div>
      <div className="absolute top-1/3 right-1/4 animate-float" style={{ animationDelay: "2s" }}>
        <Sparkles className="w-8 h-8 text-primary/40" />
      </div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
          {/* Left content */}
          <div className="space-y-8 animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 backdrop-blur-sm border border-primary/20 rounded-full">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-primary">Available for Projects</span>
            </div>

            {/* Main heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                Hi, I'm <br />
                <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">Rouf Noushad</span>
              </h1>

              <div className="flex items-center gap-3 text-xl md:text-2xl text-foreground/80">
                <div className="w-12 h-[2px] bg-primary" />
                <p>SEO Analyst • Digital Marketer</p>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Driving brand growth through <span className="text-primary font-semibold">SEO</span>, <span className="text-primary font-semibold">SMM</span>, content strategy, and data-driven marketing solutions.
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 py-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">4+</div>
                <div className="text-sm text-muted-foreground">Certifications</div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              {/* Mailto button opens email client */}
              <button
  onClick={handleMailTo}
  aria-label="Get in touch by email"
  className="inline-flex items-center gap-2 shadow-lg hover:shadow-xl transition-all group rounded-md px-4 py-3 bg-primary text-white"
>
  <Mail className="w-4 h-4" />
  <span>Get In Touch</span>
  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
</button>


              {/* View Resume opens website in a new tab */}
              <a href="/rouf.pdf" target="_blank" rel="noopener noreferrer" aria-label="View resume">
                <Button size="lg" variant="outline" className="gap-2 backdrop-blur-sm">
                  <ExternalLink className="w-4 h-4" />
                  View Resume
                </Button>
              </a>
            </div>

            {/* Contact cards */}
            <div className="grid sm:grid-cols-2 gap-3 pt-4">
              <button
                onClick={handleCall}
                className="p-4 hover:shadow-md transition-shadow group cursor-pointer border-primary/20 text-left rounded-md flex items-center gap-3"
                aria-label="Call Rouf"
              >
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Call Me</div>
                  <div className="font-semibold">Let's Talk</div>
                </div>
              </button>

              <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="p-4 hover:shadow-md transition-shadow group cursor-pointer border-primary/20 text-left rounded-md flex items-center gap-3" aria-label="Open LinkedIn profile">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Linkedin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Connect</div>
                  <div className="font-semibold">LinkedIn</div>
                </div>
              </a>

              <a href={LINKS.instagram} target="_blank" rel="noopener noreferrer" className="p-4 hover:shadow-md transition-shadow group cursor-pointer border-primary/20 text-left rounded-md flex items-center gap-3" aria-label="Open Instagram profile">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Instagram className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Follow</div>
                  <div className="font-semibold">@rouf_hq</div>
                </div>
              </a>

              <div className="p-4 hover:shadow-md transition-shadow group cursor-pointer border-primary/20 text-left rounded-md flex items-center gap-3" aria-label="Location">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Location</div>
                  <div className="font-semibold">Kottayam</div>
                </div>
              </div>
            </div>

            {/* Website link with accessible attributes */}
            <a href={LINKS.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all group mt-4" aria-label="Visit website">
              <span className="font-medium">Visit my website</span>
              <ExternalLink className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            </a>

            {/* Small inline control to copy email (useful on desktop) */}
            <div className="mt-3 flex items-center gap-3">
              <button onClick={handleCopyEmail} className="text-sm text-foreground/90 underline">
                Copy email
              </button>
              {copied && <span className="text-sm text-green-500">Copied to clipboard ✓</span>}
            </div>
          </div>

          {/* Right image */}
          <div className="relative animate-scale-in" style={{ animationDelay: "0.2s" }}>
            {/* Main image container with modern design */}
            <div className="relative z-10">
              <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
                <img src={heroImage} alt="Rouf Noushad - Digital Marketing Specialist" className="w-full h-auto object-cover" />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
              </div>
            </div>

            {/* Background decorative elements */}
            <div className="absolute -top-8 -right-8 w-72 h-72 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse" />
            <div className="absolute -bottom-8 -left-8 w-64 h-64 bg-primary/15 rounded-full blur-3xl -z-10 animate-pulse" style={{ animationDelay: "1s" }} />

            {/* Geometric shapes */}
            <div className="absolute top-10 -left-10 w-20 h-20 border-4 border-primary/30 rounded-2xl rotate-12 -z-10" />
            <div className="absolute bottom-20 -right-10 w-24 h-24 bg-primary/10 rounded-full -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
