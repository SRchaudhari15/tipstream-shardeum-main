import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Wallet, Zap, Shield, TrendingUp, ChevronRight } from "lucide-react";

const HowItWorks = () => {
  const [selectedStep, setSelectedStep] = useState<number | null>(null);

  const steps = [
    {
      id: 1,
      icon: Wallet,
      title: "Connect Wallet",
      description: "Link your MetaMask or WalletConnect wallet to get started",
      details: "Connect your preferred Web3 wallet in seconds. We support MetaMask, WalletConnect, and all major Ethereum-compatible wallets. Your wallet remains secure - we never store your private keys.",
      color: "from-blue-500 to-purple-600"
    },
    {
      id: 2,
      icon: Zap,
      title: "Send Tips",
      description: "Choose amount and send instant micro-tips to creators",
      details: "Select any amount from $0.01 and up. Tips are processed instantly on Shardeum's high-speed blockchain with near-zero fees. No waiting, no high costs.",
      color: "from-purple-600 to-pink-600"
    },
    {
      id: 3,
      icon: Shield,
      title: "Blockchain Security",
      description: "All transactions secured by Shardeum's EVM blockchain",
      details: "Every tip is recorded on-chain for complete transparency. Smart contracts ensure funds reach creators instantly with mathematical certainty. No intermediaries, no delays.",
      color: "from-pink-600 to-red-600"
    },
    {
      id: 4,
      icon: TrendingUp,
      title: "Track & Analyze",
      description: "View detailed analytics and transaction history",
      details: "Access comprehensive dashboards showing your tipping history, creator earnings, and detailed analytics. Export data, track trends, and optimize your creator support strategy.",
      color: "from-red-600 to-orange-600"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            How <span className="text-gradient">TipStream</span> Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Four simple steps to revolutionize creator support with blockchain technology
          </p>
        </div>

        {/* Interactive Flow Diagram */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <Dialog key={step.id} open={selectedStep === step.id} onOpenChange={(open) => setSelectedStep(open ? step.id : null)}>
                  <DialogTrigger asChild>
                    <div className="card-feature group cursor-pointer">
                      <div className="relative">
                        {/* Step Number */}
                        <div className="absolute -top-3 -right-3 w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                          {step.id}
                        </div>

                        {/* Icon */}
                        <div className={`w-16 h-16 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                          <Icon className="h-8 w-8 text-white" />
                        </div>

                        {/* Content */}
                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground mb-4">{step.description}</p>

                        {/* CTA */}
                        <div className="flex items-center text-primary group-hover:text-accent transition-colors">
                          <span className="text-sm font-medium">Learn more</span>
                          <ChevronRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                        </div>

                        {/* Connection Line */}
                        {index < steps.length - 1 && (
                          <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-accent"></div>
                        )}
                      </div>
                    </div>
                  </DialogTrigger>

                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle className="flex items-center space-x-3">
                        <div className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-lg flex items-center justify-center`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <span>{step.title}</span>
                      </DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <p className="text-muted-foreground">{step.details}</p>
                      <Button 
                        className="w-full btn-hero"
                        onClick={() => setSelectedStep(null)}
                      >
                        Got it!
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button 
            className="btn-hero"
            onClick={() => document.querySelector('#tippers')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Try It Now
            <Zap className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;