import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Clock, MessageCircle, Calendar } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 bg-support-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">Get in Touch</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Multiple ways to reach our support team. We're here to help you succeed.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Email Support */}
          <Card className="shadow-card-subtle hover:shadow-card-hover transition-all duration-300 border-border text-center">
            <CardHeader>
              <div className="flex items-center justify-center w-12 h-12 bg-gradient-primary rounded-lg mx-auto mb-4">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-lg">Email Support</CardTitle>
              <CardDescription>Get detailed help via email</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Average response time: 2-4 hours
              </p>
              <Button variant="outline" className="w-full">
                Send Email
              </Button>
            </CardContent>
          </Card>

          {/* Phone Support */}
          <Card className="shadow-card-subtle hover:shadow-card-hover transition-all duration-300 border-border text-center">
            <CardHeader>
              <div className="flex items-center justify-center w-12 h-12 bg-success rounded-lg mx-auto mb-4">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-lg">Phone Support</CardTitle>
              <CardDescription>Speak directly with our team</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Mon-Fri: 9AM-6PM EST
              </p>
              <Button variant="outline" className="w-full">
                Call Now
              </Button>
            </CardContent>
          </Card>

          {/* Live Chat */}
          <Card className="shadow-card-subtle hover:shadow-card-hover transition-all duration-300 border-border text-center">
            <CardHeader>
              <div className="flex items-center justify-center w-12 h-12 bg-warning rounded-lg mx-auto mb-4">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-lg">Live Chat</CardTitle>
              <CardDescription>Instant help when you need it</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Available 24/7
              </p>
              <Button variant="outline" className="w-full">
                Start Chat
              </Button>
            </CardContent>
          </Card>

          {/* Video Call */}
          <Card className="shadow-card-subtle hover:shadow-card-hover transition-all duration-300 border-border text-center">
            <CardHeader>
              <div className="flex items-center justify-center w-12 h-12 bg-destructive rounded-lg mx-auto mb-4">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-lg">Video Call</CardTitle>
              <CardDescription>Schedule a personalized session</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Premium support only
              </p>
              <Button variant="outline" className="w-full">
                Book Call
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="shadow-card-subtle border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Our Office</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground">Headquarters</h4>
                <p className="text-muted-foreground">
                  123 Tech Street<br />
                  San Francisco, CA 94105<br />
                  United States
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">European Office</h4>
                <p className="text-muted-foreground">
                  456 Innovation Ave<br />
                  London, UK SW1A 1AA<br />
                  United Kingdom
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card-subtle border-border">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-primary" />
                <span>Support Hours</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground">Business Hours</h4>
                <div className="text-muted-foreground space-y-1">
                  <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                  <p>Saturday: 10:00 AM - 4:00 PM EST</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground">Emergency Support</h4>
                <p className="text-muted-foreground">
                  24/7 availability for critical issues<br />
                  (Premium customers only)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Contact */}
        <div className="text-center mt-12">
          <Card className="max-w-2xl mx-auto shadow-card-subtle border-border">
            <CardHeader>
              <CardTitle>Need Immediate Help?</CardTitle>
              <CardDescription>
                Choose the fastest way to connect with our support team
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button className="bg-gradient-primary hover:shadow-card-hover transition-all">
                  Start Live Chat
                </Button>
                <Button variant="outline">
                  Call Support
                </Button>
                <Button variant="outline">
                  Submit Ticket
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;