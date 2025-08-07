import { Button } from "@/components/ui/button";
import { HeadphonesIcon, MessageCircle, Menu } from "lucide-react";
import { useState } from "react";

const SupportHeader = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-card border-b border-border shadow-card-subtle">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-primary rounded-lg">
              <HeadphonesIcon className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">SupportHub</h1>
              <p className="text-sm text-muted-foreground">Help Center</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-foreground hover:text-primary transition-colors">
              Home
            </a>
            <a href="#tickets" className="text-foreground hover:text-primary transition-colors">
              Support Tickets
            </a>
            <a href="#knowledge-base" className="text-foreground hover:text-primary transition-colors">
              Knowledge Base
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition-colors">
              Contact
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm" className="hidden md:flex items-center space-x-2">
              <MessageCircle className="h-4 w-4" />
              <span>Live Chat</span>
            </Button>
            
            <Button size="sm" className="bg-gradient-primary hover:shadow-card-hover transition-all">
              Submit Ticket
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="outline"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pt-4 border-t border-border">
            <div className="flex flex-col space-y-3">
              <a href="#home" className="text-foreground hover:text-primary transition-colors">
                Home
              </a>
              <a href="#tickets" className="text-foreground hover:text-primary transition-colors">
                Support Tickets
              </a>
              <a href="#knowledge-base" className="text-foreground hover:text-primary transition-colors">
                Knowledge Base
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </a>
              <Button variant="outline" className="flex items-center justify-center space-x-2 mt-2">
                <MessageCircle className="h-4 w-4" />
                <span>Live Chat</span>
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default SupportHeader;