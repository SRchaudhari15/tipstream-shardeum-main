import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Zap, Globe, Eye, Clock, DollarSign, ChevronRight, ExternalLink } from "lucide-react";

const Technology = () => {
  const [selectedTx, setSelectedTx] = useState<string | null>(null);

  const features = [
    {
      icon: Zap,
      title: "Auto-scaling",
      description: "Shardeum dynamically adds shards as network usage grows",
      color: "from-yellow-500 to-orange-600"
    },
    {
      icon: DollarSign,
      title: "Low Fees",
      description: "Near-zero transaction costs regardless of network congestion",
      color: "from-green-500 to-emerald-600"
    },
    {
      icon: Globe,
      title: "EVM Compatible",
      description: "Fully compatible with Ethereum smart contracts and tools",
      color: "from-blue-500 to-purple-600"
    },
    {
      icon: Shield,
      title: "Secure",
      description: "Atomic and cross-shard composability with proven security",
      color: "from-purple-500 to-pink-600"
    }
  ];

  const mockTransactions = [
    {
      id: "0xa1b2c3d4...",
      from: "tipper_42",
      to: "Artist_Luna",
      amount: "0.15 SHM",
      time: "2 seconds ago",
      status: "confirmed",
      fee: "$0.002"
    },
    {
      id: "0xe5f6a7b8...",
      from: "crypto_fan",
      to: "DevCoder",
      amount: "0.08 SHM",
      time: "45 seconds ago",
      status: "confirmed",
      fee: "$0.001"
    },
    {
      id: "0x9c8d7e6f...",
      from: "supporter_1",
      to: "MusicMaker",
      amount: "0.25 SHM",
      time: "2 minutes ago",
      status: "confirmed",
      fee: "$0.003"
    },
    {
      id: "0x5a4b3c2d...",
      from: "tip_master",
      to: "GameStreamer",
      amount: "0.50 SHM",
      time: "5 minutes ago",
      status: "confirmed",
      fee: "$0.005"
    }
  ];

  const securityFeatures = [
    {
      title: "Smart Contract Audits",
      description: "All contracts audited by leading security firms",
      status: "Completed"
    },
    {
      title: "Non-custodial",
      description: "You always maintain control of your funds",
      status: "Built-in"
    },
    {
      title: "Open Source",
      description: "All code is publicly available and verified",
      status: "Available"
    },
    {
      title: "Bug Bounty",
      description: "Active bug bounty program for continuous security",
      status: "Active"
    }
  ];

  return (
    <section id="technology" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Powered by <span className="text-gradient">Shardeum</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Next-generation blockchain technology enabling scalable, secure, and affordable micro-payments
          </p>
        </div>

        <Tabs defaultValue="architecture" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="architecture">Architecture</TabsTrigger>
            <TabsTrigger value="transparency">Live Transparency</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          <TabsContent value="architecture" className="space-y-8">
            {/* Shardeum Features */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="card-feature">
                    <CardContent className="pt-6">
                      <div className={`w-12 h-12 bg-gradient-to-r ${feature.color} rounded-lg flex items-center justify-center mb-4`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h3 className="font-bold mb-2">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Architecture Diagram */}
            <Card className="card-glow">
              <CardHeader>
                <CardTitle>How Shardeum Scales</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center p-6 bg-secondary/30 rounded-lg">
                      <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold">1</span>
                      </div>
                      <h4 className="font-bold mb-2">Tip Initiated</h4>
                      <p className="text-sm text-muted-foreground">User sends tip through TipStream interface</p>
                    </div>
                    <div className="text-center p-6 bg-secondary/30 rounded-lg">
                      <div className="w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold">2</span>
                      </div>
                      <h4 className="font-bold mb-2">Shard Processing</h4>
                      <p className="text-sm text-muted-foreground">Transaction processed on optimal shard</p>
                    </div>
                    <div className="text-center p-6 bg-secondary/30 rounded-lg">
                      <div className="w-16 h-16 bg-gradient-to-r from-success to-accent rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold">3</span>
                      </div>
                      <h4 className="font-bold mb-2">Instant Settlement</h4>
                      <p className="text-sm text-muted-foreground">Creator receives funds immediately</p>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <Button className="btn-outline-glow" asChild>
                      <a href="https://shardeum.org" target="_blank" rel="noopener noreferrer">
                        Learn More About Shardeum
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transparency" className="space-y-8">
            <Card className="card-glow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Eye className="h-5 w-5" />
                  <span>Live Transaction Feed</span>
                  <Badge variant="outline" className="ml-auto">
                    <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                    Live
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockTransactions.map((tx) => (
                    <div 
                      key={tx.id}
                      className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer"
                      onClick={() => setSelectedTx(tx.id)}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full"></div>
                          <span className="font-mono text-sm">{tx.id}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm">
                          <span className="text-muted-foreground">{tx.from}</span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{tx.to}</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-accent font-semibold">{tx.amount}</div>
                        <div className="text-xs text-muted-foreground">{tx.time}</div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                  <div className="flex items-center justify-between text-sm">
                    <span>Average transaction fee</span>
                    <span className="font-semibold text-success">$0.002</span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-2">
                    <span>Average confirmation time</span>
                    <span className="font-semibold text-success">&lt; 2 seconds</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="card-glow">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5" />
                    <span>Security Features</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {securityFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                        <div>
                          <h4 className="font-medium">{feature.title}</h4>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                        <Badge variant="outline" className="bg-success/20 text-success border-success/50">
                          {feature.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="card-glow">
                <CardHeader>
                  <CardTitle>Privacy & Data Protection</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">No Personal Data Storage</h4>
                        <p className="text-sm text-muted-foreground">We only store wallet addresses and transaction hashes</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">Decentralized by Design</h4>
                        <p className="text-sm text-muted-foreground">No central authority can freeze or reverse transactions</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <div>
                        <h4 className="font-medium">GDPR Compliant</h4>
                        <p className="text-sm text-muted-foreground">Full compliance with global privacy regulations</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-border">
                    <Button variant="outline" className="w-full" asChild>
                      <a href="#" target="_blank" rel="noopener noreferrer">
                        View Security Audit Report
                        <ExternalLink className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default Technology;