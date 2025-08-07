import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ChevronRight, HelpCircle, Settings, CreditCard, Shield, Smartphone } from "lucide-react";

const faqData = [
  {
    category: "Getting Started",
    icon: HelpCircle,
    color: "bg-primary",
    questions: [
      { question: "How do I create my first account?", views: "2.1k" },
      { question: "What features are included in the free plan?", views: "1.8k" },
      { question: "How to set up two-factor authentication?", views: "1.5k" },
    ]
  },
  {
    category: "Account & Settings",
    icon: Settings,
    color: "bg-success",
    questions: [
      { question: "How do I change my password?", views: "3.2k" },
      { question: "Can I update my email address?", views: "2.4k" },
      { question: "How to delete my account permanently?", views: "1.1k" },
    ]
  },
  {
    category: "Billing & Payments",
    icon: CreditCard,
    color: "bg-warning",
    questions: [
      { question: "How do I update my payment method?", views: "2.7k" },
      { question: "When will I be charged for my subscription?", views: "2.1k" },
      { question: "How to download my invoices?", views: "1.9k" },
    ]
  },
  {
    category: "Security & Privacy",
    icon: Shield,
    color: "bg-destructive",
    questions: [
      { question: "How secure is my data?", views: "4.1k" },
      { question: "What information do you collect?", views: "1.7k" },
      { question: "How to report a security issue?", views: "892" },
    ]
  },
  {
    category: "Mobile App",
    icon: Smartphone,
    color: "bg-accent text-accent-foreground",
    questions: [
      { question: "How to download the mobile app?", views: "3.5k" },
      { question: "Why isn't the app syncing with web?", views: "1.3k" },
      { question: "How to enable push notifications?", views: "2.2k" },
    ]
  }
];

const KnowledgeBase = () => {
  return (
    <section id="knowledge-base" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Knowledge Base</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to commonly asked questions and learn how to make the most of our platform.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
            <Input
              placeholder="Search knowledge base..."
              className="pl-12 pr-4 py-3 border-border bg-card shadow-card-subtle"
            />
          </div>
        </div>

        {/* FAQ Categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faqData.map((category, index) => (
            <Card key={index} className="shadow-card-subtle hover:shadow-card-hover transition-all duration-300 border-border">
              <CardHeader>
                <CardTitle className="flex items-center space-x-3">
                  <div className={`flex items-center justify-center w-10 h-10 ${category.color} rounded-lg`}>
                    <category.icon className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-lg">{category.category}</span>
                </CardTitle>
                <CardDescription>
                  Most popular questions in this category
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {category.questions.map((faq, faqIndex) => (
                    <div key={faqIndex} className="group cursor-pointer">
                      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors">
                        <div className="flex-1">
                          <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                            {faq.question}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              {faq.views} views
                            </Badge>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Popular Articles */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Popular Articles</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Card className="shadow-card-subtle hover:shadow-card-hover transition-all duration-300 border-border cursor-pointer">
              <CardHeader>
                <CardTitle className="text-lg">Complete Setup Guide</CardTitle>
                <CardDescription>
                  A comprehensive guide to get you started with all features
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Guide</Badge>
                  <span className="text-sm text-muted-foreground">8 min read</span>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-card-subtle hover:shadow-card-hover transition-all duration-300 border-border cursor-pointer">
              <CardHeader>
                <CardTitle className="text-lg">Troubleshooting Common Issues</CardTitle>
                <CardDescription>
                  Solutions to the most frequently reported problems
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant="outline">Troubleshooting</Badge>
                  <span className="text-sm text-muted-foreground">12 min read</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default KnowledgeBase;