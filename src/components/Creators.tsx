import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { QrCode, Copy, Download, BarChart3, DollarSign, Users, TrendingUp } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Creators = () => {
  const [creatorName, setCreatorName] = useState("");
  const [tipPageUrl, setTipPageUrl] = useState("");
  const { toast } = useToast();

  const generateTipPage = () => {
    if (!creatorName.trim()) return;
    
    const url = `https://tipstream.app/tip/${creatorName.toLowerCase().replace(/\s+/g, '-')}`;
    setTipPageUrl(url);
    
    toast({
      title: "Tip page created!",
      description: "Your personalized tipping page is ready to share.",
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard!",
      description: "Link copied successfully.",
    });
  };

  const dashboardData = {
    totalEarnings: "247.65",
    thisWeek: "52.40",
    tipCount: 186,
    uniqueTippers: 42
  };

  return (
    <section id="creators" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            For <span className="text-gradient">Creators</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Create your personalized tip page and start earning instantly with zero platform fees
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Creator Onboarding */}
          <div className="space-y-8">
            <Card className="card-glow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <QrCode className="h-5 w-5" />
                  <span>Create Your Tip Page</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="creator-name">Creator Name</Label>
                  <Input
                    id="creator-name"
                    placeholder="Enter your creator name"
                    value={creatorName}
                    onChange={(e) => setCreatorName(e.target.value)}
                    className="bg-secondary/50"
                  />
                </div>

                <Button 
                  onClick={generateTipPage}
                  disabled={!creatorName.trim()}
                  className="w-full btn-hero"
                >
                  Generate Tip Page
                </Button>

                {tipPageUrl && (
                  <div className="space-y-4 p-4 bg-secondary/30 rounded-lg animate-fade-in">
                    <div>
                      <Label className="text-sm font-medium">Your Tip Page URL</Label>
                      <div className="flex items-center space-x-2 mt-2">
                        <Input 
                          value={tipPageUrl} 
                          readOnly 
                          className="bg-background/50"
                        />
                        <Button
                          size="icon"
                          variant="outline"
                          onClick={() => copyToClipboard(tipPageUrl)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex justify-center p-6 bg-white rounded-lg">
                      <div className="w-32 h-32 bg-gradient-primary rounded-lg flex items-center justify-center">
                        <QrCode className="h-16 w-16 text-white" />
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => copyToClipboard(tipPageUrl)}
                      >
                        <Copy className="h-4 w-4 mr-2" />
                        Copy Link
                      </Button>
                      <Button variant="outline" className="flex-1">
                        <Download className="h-4 w-4 mr-2" />
                        Download QR
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Creator Tips */}
            <Card className="card-feature">
              <CardHeader>
                <CardTitle>Growth Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Share your QR code</h4>
                      <p className="text-sm text-muted-foreground">Add your QR code to social profiles, videos, and streams</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Engage with supporters</h4>
                      <p className="text-sm text-muted-foreground">Thank tippers publicly to encourage more support</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">3</span>
                    </div>
                    <div>
                      <h4 className="font-medium">Set tip goals</h4>
                      <p className="text-sm text-muted-foreground">Create content around funding specific projects</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dashboard Preview */}
          <div className="space-y-8">
            <Card className="card-glow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="h-5 w-5" />
                  <span>Creator Dashboard Preview</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <DollarSign className="h-4 w-4 text-primary" />
                      <span className="text-sm font-medium">Total Earnings</span>
                    </div>
                    <div className="text-2xl font-bold text-gradient">{dashboardData.totalEarnings} SHM</div>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-accent/20 to-primary/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="h-4 w-4 text-accent" />
                      <span className="text-sm font-medium">This Week</span>
                    </div>
                    <div className="text-2xl font-bold text-gradient">{dashboardData.thisWeek} SHM</div>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-secondary/50 to-muted/50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <BarChart3 className="h-4 w-4 text-foreground" />
                      <span className="text-sm font-medium">Total Tips</span>
                    </div>
                    <div className="text-2xl font-bold">{dashboardData.tipCount}</div>
                  </div>
                  <div className="p-4 bg-gradient-to-r from-muted/50 to-secondary/50 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Users className="h-4 w-4 text-foreground" />
                      <span className="text-sm font-medium">Supporters</span>
                    </div>
                    <div className="text-2xl font-bold">{dashboardData.uniqueTippers}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="font-medium">Recent Tips</h4>
                  {[
                    { user: "CryptoFan42", amount: "0.15 SHM", time: "2m ago" },
                    { user: "Supporter1", amount: "0.08 SHM", time: "15m ago" },
                    { user: "TipperPro", amount: "0.25 SHM", time: "1h ago" },
                  ].map((tip, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
                      <div>
                        <div className="font-medium text-sm">{tip.user}</div>
                        <div className="text-xs text-muted-foreground">{tip.time}</div>
                      </div>
                      <div className="text-accent font-semibold">{tip.amount}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Creators;