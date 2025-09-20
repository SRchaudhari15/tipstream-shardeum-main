import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageCircle, Users, ExternalLink, Send, BookOpen, Bug, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Community = () => {
  const [feedback, setFeedback] = useState({
    type: "",
    title: "",
    description: "",
    email: ""
  });
  const { toast } = useToast();

  const communityLinks = [
    {
      name: "Discord",
      icon: "💬",
      description: "Join our active community for real-time support and discussions",
      members: "2.4k",
      url: "https://discord.gg/tipstream",
      color: "from-indigo-500 to-purple-600"
    },
    {
      name: "Telegram",
      icon: "📱",
      description: "Get instant updates and connect with the team",
      members: "1.8k", 
      url: "https://t.me/tipstream",
      color: "from-blue-500 to-cyan-600"
    },
    {
      name: "Twitter",
      icon: "🐦",
      description: "Follow us for the latest news and updates",
      members: "5.2k",
      url: "https://twitter.com/tipstream",
      color: "from-cyan-500 to-blue-600"
    },
    {
      name: "GitHub",
      icon: "⚡",
      description: "Contribute to our open-source codebase",
      members: "342",
      url: "https://github.com/tipstream",
      color: "from-gray-600 to-gray-800"
    }
  ];

  const resources = [
    {
      title: "Getting Started Guide",
      description: "Complete walkthrough for new users",
      icon: BookOpen,
      category: "Tutorial"
    },
    {
      title: "Wallet Setup Tutorial",
      description: "Step-by-step wallet connection guide",
      icon: BookOpen,
      category: "Tutorial"
    },
    {
      title: "Creator Best Practices",
      description: "Tips to maximize your earnings",
      icon: Lightbulb,
      category: "Guide"
    },
    {
      title: "Shardeum Benefits",
      description: "Understanding our blockchain choice",
      icon: BookOpen,
      category: "Education"
    }
  ];

  const feedbackTypes = [
    { value: "feature", label: "Feature Request", icon: Lightbulb },
    { value: "bug", label: "Bug Report", icon: Bug },
    { value: "general", label: "General Feedback", icon: MessageCircle }
  ];

  const handleSubmitFeedback = () => {
    if (!feedback.type || !feedback.title || !feedback.description) {
      toast({
        title: "Please fill all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Feedback Submitted!",
      description: "Thank you for your feedback. We'll get back to you soon."
    });

    setFeedback({ type: "", title: "", description: "", email: "" });
  };

  return (
    <section id="community" className="py-20 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Join Our <span className="text-gradient">Community</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Connect with creators, tippers, and developers building the future of creator monetization
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Community Links */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              {communityLinks.map((link, index) => (
                <Card key={index} className="card-feature group cursor-pointer" onClick={() => window.open(link.url, '_blank')}>
                  <CardContent className="pt-6">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`w-12 h-12 bg-gradient-to-r ${link.color} rounded-lg flex items-center justify-center text-2xl`}>
                        {link.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-bold">{link.name}</h3>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                          <Users className="h-3 w-3" />
                          <span>{link.members} members</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{link.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Educational Resources */}
            <Card className="card-glow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5" />
                  <span>Educational Resources</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {resources.map((resource, index) => {
                    const Icon = resource.icon;
                    return (
                      <div key={index} className="flex items-center justify-between p-4 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors cursor-pointer">
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <Icon className="h-4 w-4 text-white" />
                          </div>
                          <div>
                            <h4 className="font-medium">{resource.title}</h4>
                            <p className="text-sm text-muted-foreground">{resource.description}</p>
                          </div>
                        </div>
                        <Badge variant="outline">{resource.category}</Badge>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Feedback Form */}
          <div>
            <Card className="card-glow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>Send Feedback</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="feedback-type">Type *</Label>
                  <Select value={feedback.type} onValueChange={(value) => setFeedback({...feedback, type: value})}>
                    <SelectTrigger className="bg-secondary/50">
                      <SelectValue placeholder="Select feedback type" />
                    </SelectTrigger>
                    <SelectContent>
                      {feedbackTypes.map(type => {
                        const Icon = type.icon;
                        return (
                          <SelectItem key={type.value} value={type.value}>
                            <div className="flex items-center space-x-2">
                              <Icon className="h-4 w-4" />
                              <span>{type.label}</span>
                            </div>
                          </SelectItem>
                        );
                      })}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback-title">Title *</Label>
                  <Input
                    id="feedback-title"
                    placeholder="Brief summary"
                    value={feedback.title}
                    onChange={(e) => setFeedback({...feedback, title: e.target.value})}
                    className="bg-secondary/50"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback-description">Description *</Label>
                  <Textarea
                    id="feedback-description"
                    placeholder="Detailed description"
                    value={feedback.description}
                    onChange={(e) => setFeedback({...feedback, description: e.target.value})}
                    className="bg-secondary/50 min-h-[100px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="feedback-email">Email (optional)</Label>
                  <Input
                    id="feedback-email"
                    type="email"
                    placeholder="your@email.com"
                    value={feedback.email}
                    onChange={(e) => setFeedback({...feedback, email: e.target.value})}
                    className="bg-secondary/50"
                  />
                </div>

                <Button 
                  onClick={handleSubmitFeedback}
                  className="w-full btn-hero"
                >
                  <Send className="h-4 w-4 mr-2" />
                  Submit Feedback
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  We read every message and typically respond within 24 hours
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Community;