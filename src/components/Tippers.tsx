import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Wallet, Zap, Search, Filter, Heart, Star, Music, Gamepad2, Brush, Code } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Tippers = () => {
  const [selectedCreator, setSelectedCreator] = useState<string>("");
  const [tipAmount, setTipAmount] = useState<string>("");
  const [isConnected, setIsConnected] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const { toast } = useToast();

  const creators = [
    {
      id: "1",
      name: "Artist_Luna",
      category: "art",
      avatar: "🎨",
      description: "Digital artist creating stunning NFT collections",
      tips: 1247,
      rating: 4.9,
      online: true
    },
    {
      id: "2", 
      name: "DevCoder",
      category: "tech",
      avatar: "💻",
      description: "Open source developer and coding tutorials",
      tips: 892,
      rating: 4.8,
      online: true
    },
    {
      id: "3",
      name: "MusicMaker",
      category: "music",
      avatar: "🎵",
      description: "Electronic music producer and DJ",
      tips: 756,
      rating: 4.7,
      online: false
    },
    {
      id: "4",
      name: "GameStreamer",
      category: "gaming",
      avatar: "🎮",
      description: "Professional esports player and streamer",
      tips: 2103,
      rating: 4.9,
      online: true
    }
  ];

  const categories = [
    { value: "all", label: "All Categories", icon: Star },
    { value: "art", label: "Art & Design", icon: Brush },
    { value: "music", label: "Music", icon: Music },
    { value: "gaming", label: "Gaming", icon: Gamepad2 },
    { value: "tech", label: "Tech", icon: Code }
  ];

  const presetAmounts = ["0.01", "0.05", "0.10", "0.25", "0.50", "1.00"];

  const filteredCreators = creators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         creator.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || creator.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const connectWallet = () => {
    setIsConnected(true);
    toast({
      title: "Wallet Connected!",
      description: "MetaMask connected successfully.",
    });
  };

  const sendTip = () => {
    if (!selectedCreator || !tipAmount || !isConnected) return;
    
    const creator = creators.find(c => c.id === selectedCreator);
    toast({
      title: "Tip Sent! ⚡",
      description: `Successfully sent ${tipAmount} SHM to ${creator?.name}`,
    });
    
    setTipAmount("");
    setSelectedCreator("");
  };

  return (
    <section id="tippers" className="py-20 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            For <span className="text-gradient">Tippers</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Support your favorite creators with instant micro-tips powered by blockchain technology
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Creator Discovery */}
          <div className="lg:col-span-2 space-y-6">
            {/* Search & Filter */}
            <Card className="card-glow">
              <CardContent className="pt-6">
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search creators..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-secondary/50"
                    />
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-full sm:w-48 bg-secondary/50">
                      <div className="flex items-center space-x-2">
                        <Filter className="h-4 w-4" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map(category => {
                        const Icon = category.icon;
                        return (
                          <SelectItem key={category.value} value={category.value}>
                            <div className="flex items-center space-x-2">
                              <Icon className="h-4 w-4" />
                              <span>{category.label}</span>
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Creators Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {filteredCreators.map((creator) => (
                <Card 
                  key={creator.id} 
                  className={`card-feature cursor-pointer transition-all ${
                    selectedCreator === creator.id ? 'ring-2 ring-primary' : ''
                  }`}
                  onClick={() => setSelectedCreator(creator.id)}
                >
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="text-2xl">{creator.avatar}</div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-bold">{creator.name}</h3>
                          {creator.online && (
                            <div className="w-2 h-2 bg-success rounded-full"></div>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{creator.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1">
                          <Heart className="h-4 w-4 text-red-500" />
                          <span>{creator.tips}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 text-yellow-500" />
                          <span>{creator.rating}</span>
                        </div>
                      </div>
                      <Badge variant={creator.category === "gaming" ? "default" : "secondary"}>
                        {creator.category}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Tipping Interface */}
          <div className="space-y-6">
            <Card className="card-glow sticky top-24">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>Send Tip</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {!isConnected ? (
                  <Button onClick={connectWallet} className="w-full btn-hero">
                    <Wallet className="h-4 w-4 mr-2" />
                    Connect Wallet
                  </Button>
                ) : (
                  <div className="flex items-center space-x-2 p-3 bg-success/20 rounded-lg">
                    <div className="w-2 h-2 bg-success rounded-full"></div>
                    <span className="text-sm font-medium">Wallet Connected</span>
                  </div>
                )}

                {isConnected && (
                  <>
                    <div className="space-y-2">
                      <Label>Select Creator</Label>
                      <Select value={selectedCreator} onValueChange={setSelectedCreator}>
                        <SelectTrigger className="bg-secondary/50">
                          <SelectValue placeholder="Choose a creator" />
                        </SelectTrigger>
                        <SelectContent>
                          {creators.map((creator) => (
                            <SelectItem key={creator.id} value={creator.id}>
                              <div className="flex items-center space-x-2">
                                <span>{creator.avatar}</span>
                                <span>{creator.name}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Tip Amount (SHM)</Label>
                      <Input
                        type="number"
                        placeholder="0.00"
                        value={tipAmount}
                        onChange={(e) => setTipAmount(e.target.value)}
                        className="bg-secondary/50"
                        step="0.01"
                        min="0.01"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Quick Amounts</Label>
                      <div className="grid grid-cols-3 gap-2">
                        {presetAmounts.map((amount) => (
                          <Button
                            key={amount}
                            variant="outline"
                            size="sm"
                            onClick={() => setTipAmount(amount)}
                            className="text-xs"
                          >
                            {amount} SHM
                          </Button>
                        ))}
                      </div>
                    </div>

                    <Button 
                      onClick={sendTip}
                      disabled={!selectedCreator || !tipAmount}
                      className="w-full btn-hero"
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Send Tip
                    </Button>

                    {tipAmount && (
                      <div className="text-xs text-muted-foreground text-center">
                        Transaction fee: ~$0.01 • Instant settlement
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tippers;