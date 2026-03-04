import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Droplets, Heart, Shield, Users } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const FEATURES = [
  {
    icon: Droplets,
    title: "Verified Donors",
    desc: "Access a network of registered, verified blood donors in your city.",
  },
  {
    icon: Users,
    title: "All Blood Groups",
    desc: "Find donors across all 8 blood groups — A, B, AB, and O, positive and negative.",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    desc: "Built on the Internet Computer with decentralized identity authentication.",
  },
];

export function LandingPage() {
  const { login, identity, isLoggingIn, isInitializing } =
    useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      void navigate({ to: "/dashboard" });
    }
  }, [identity, navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background image overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(/assets/generated/blood-bank-hero.dim_1600x900.jpg)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-crimson-deep/90 via-crimson-900/80 to-foreground/70" />
        {/* Decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-16 right-16 w-48 h-48 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-24 left-8 w-64 h-64 rounded-full bg-crimson/20 blur-3xl" />
        </div>

        <div className="relative container mx-auto px-4 md:px-6 py-24 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-2xl"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Heart className="w-4 h-4 text-crimson-light animate-pulse-blood" />
              <span className="text-white/90 text-sm font-medium">
                Saving Lives Together
              </span>
            </div>

            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] tracking-tight mb-6">
              Every Drop
              <br />
              <span className="text-crimson-light">Counts.</span>
            </h1>

            <p className="text-white/75 text-lg md:text-xl leading-relaxed mb-10 max-w-lg font-body">
              Connect with verified blood donors in your area. Register as a
              donor, find the right blood group, and help save lives — all in
              one secure platform.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={login}
                disabled={isLoggingIn || isInitializing}
                data-ocid="landing.login_button"
                className="bg-white text-crimson-deep hover:bg-crimson-50 font-semibold px-8 h-12 shadow-blood group"
              >
                {isLoggingIn ? (
                  "Connecting..."
                ) : (
                  <>
                    Get Started
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={login}
                disabled={isLoggingIn || isInitializing}
                className="border-white/30 text-white hover:bg-white/10 hover:text-white font-medium px-8 h-12 backdrop-blur-sm"
              >
                Sign In
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-crimson border-y border-crimson-700/40">
        <div className="container mx-auto px-4 py-8 grid grid-cols-3 gap-6 text-center">
          {[
            { value: "8+", label: "Blood Groups" },
            { value: "24/7", label: "Available" },
            { value: "100%", label: "Secure" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
            >
              <p className="font-display text-3xl md:text-4xl font-bold text-white">
                {stat.value}
              </p>
              <p className="text-white/70 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 md:px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Why LifeFlow?
          </h2>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            A modern platform built to connect donors and recipients quickly and
            safely.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group p-6 rounded-2xl border border-border/60 bg-card shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-crimson/10 flex items-center justify-center mb-4 group-hover:bg-crimson/15 transition-colors">
                <feature.icon className="w-6 h-6 text-crimson" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-crimson-50 border-t border-crimson/10">
        <div className="container mx-auto px-4 md:px-6 py-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Ready to make a difference?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-md mx-auto">
              Register as a donor today and become part of a community saving
              lives.
            </p>
            <Button
              size="lg"
              onClick={login}
              disabled={isLoggingIn || isInitializing}
              data-ocid="landing.login_button"
              className="bg-crimson hover:bg-crimson-700 text-white font-semibold px-10 h-12 shadow-blood"
            >
              {isLoggingIn ? "Connecting..." : "Register Now"}
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card">
        <div className="container mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Droplets className="w-4 h-4 text-crimson" />
            <span className="font-display font-semibold text-foreground">
              LifeFlow
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()}. Built with{" "}
            <Heart className="w-3.5 h-3.5 inline text-crimson" /> using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-crimson hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
