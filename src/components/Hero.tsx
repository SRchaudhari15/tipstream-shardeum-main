import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, TrendingUp, Users } from "lucide-react";

const Hero = () => {
  const [tipCount, setTipCount] = useState(1247);
  const [totalVolume, setTotalVolume] = useState(12456.78);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTipCount(prev => prev + Math.floor(Math.random() * 3) + 1);
      setTotalVolume(prev => prev + (Math.random() * 5) + 0.1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const mockTips = [
    { creator: "Artist_Luna", amount: "0.05 SHM", time: "2s ago" },
    { creator: "DevCoder", amount: "0.12 SHM", time: "8s ago" },
    { creator: "MusicMaker", amount: "0.08 SHM", time: "15s ago" },
    { creator: "WriterPro", amount: "0.25 SHM", time: "23s ago" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10"></div>
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left space-y-8 animate-slide-in">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                Empowering{" "}
                <span className="text-gradient">Creators</span>{" "}
                with Instant{" "}
                <span className="text-glow">Micro-Tips</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                Powered by Shardeum blockchain. Zero fees, instant transfers, complete transparency.
                The future of creator monetization starts here.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                className="btn-hero group"
                onClick={() => document.querySelector('#tippers')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Start Tipping
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button 
                className="btn-outline-glow"
                onClick={() => document.querySelector('#creators')?.scrollIntoView({ behavior: 'smooth' })}
              >
                For Creators
              </Button>
            </div>

            {/* Live Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-gradient">{tipCount.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">Tips Sent</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gradient">{totalVolume.toFixed(2)} SHM</div>
                <div className="text-sm text-muted-foreground">Total Volume</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-gradient">892</div>
                <div className="text-sm text-muted-foreground">Active Creators</div>
              </div>
            </div>
          </div>

          {/* Right Content - Live Feed */}
          <div className="animate-slide-in" style={{ animationDelay: "0.3s" }}>
            <div className="card-glow max-w-md mx-auto lg:ml-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold">Live Tip Feed</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                  <span className="text-sm text-muted-foreground">Live</span>
                </div>
              </div>

              <div className="space-y-4">
                {mockTips.map((tip, index) => (
                  <div 
                    key={index} 
                    className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                        <Zap className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <div className="font-medium">{tip.creator}</div>
                        <div className="text-xs text-muted-foreground">{tip.time}</div>
                      </div>
                    </div>
                    <div className="text-accent font-semibold">{tip.amount}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <TrendingUp className="h-4 w-4" />
                    <span>+12% today</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Users className="h-4 w-4" />
                    <span>34 online</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;