import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MessageCircle, FileText, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="bg-gradient-hero py-20">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-fade-in">
            How can we help you?
          </h1>
          <p className="text-xl text-muted-foreground mb-8 animate-fade-in">
            Get instant support, find answers, or connect with our team. We're here to make your experience seamless.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12 animate-fade-in">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search for answers, guides, or common issues..."
                className="pl-12 pr-4 py-4 text-lg border-border bg-card shadow-card-subtle"
              />
              <Button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-primary">
                Search
              </Button>
            </div>
          </div>

          {/* Quick Action Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto animate-fade-in">
            <div className="bg-card p-6 rounded-xl shadow-card-subtle hover:shadow-card-hover transition-all duration-300 cursor-pointer group">
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg mb-4 mx-auto group-hover:animate-bounce-gentle">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Live Chat</h3>
              <p className="text-muted-foreground">Get instant help from our support team</p>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-card-subtle hover:shadow-card-hover transition-all duration-300 cursor-pointer group">
              <div className="flex items-center justify-center w-12 h-12 bg-success rounded-lg mb-4 mx-auto group-hover:animate-bounce-gentle">
                <FileText className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Submit Ticket</h3>
              <p className="text-muted-foreground">Report issues and track their progress</p>
            </div>

            <div className="bg-card p-6 rounded-xl shadow-card-subtle hover:shadow-card-hover transition-all duration-300 cursor-pointer group">
              <div className="flex items-center justify-center w-12 h-12 bg-warning rounded-lg mb-4 mx-auto group-hover:animate-bounce-gentle">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Community</h3>
              <p className="text-muted-foreground">Connect with other users and experts</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;