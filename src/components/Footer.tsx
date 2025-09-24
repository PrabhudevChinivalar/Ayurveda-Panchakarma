import { Link } from "react-router-dom";
import { Flower2, Phone, Mail, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <Flower2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-playfair font-semibold">
                Ayurveda Panchakarma
              </span>
            </Link>
            <p className="text-muted-foreground font-inter text-sm">
              Authentic Ayurvedic healing through traditional Panchakarma therapies. 
              Restore your natural balance and achieve lasting wellness.
            </p>
            <Button className="bg-primary hover:bg-primary/90">
              Book Consultation
            </Button>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-playfair font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors font-inter">About Us</Link></li>
              <li><Link to="/therapies" className="text-muted-foreground hover:text-primary transition-colors font-inter">Therapies</Link></li>
              <li><Link to="/programs" className="text-muted-foreground hover:text-primary transition-colors font-inter">Wellness Programs</Link></li>
              <li><Link to="/testimonials" className="text-muted-foreground hover:text-primary transition-colors font-inter">Testimonials</Link></li>
              <li><Link to="/resources" className="text-muted-foreground hover:text-primary transition-colors font-inter">Resources & Blog</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-playfair font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground font-inter">Panchakarma Detox</li>
              <li className="text-muted-foreground font-inter">Ayurvedic Consultation</li>
              <li className="text-muted-foreground font-inter">Rejuvenation Therapy</li>
              <li className="text-muted-foreground font-inter">Stress Management</li>
              <li className="text-muted-foreground font-inter">Weight Management</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-playfair font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground font-inter">
                  123 Wellness Street<br />
                  Holistic Health District<br />
                  Mumbai, India 400001
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground font-inter">+91 98765 43210</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground font-inter">info@ayurvedapanchakarma.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="h-4 w-4 text-primary mt-1" />
                <div className="text-muted-foreground font-inter">
                  <div>Mon - Sat: 9:00 AM - 6:00 PM</div>
                  <div>Sunday: 10:00 AM - 4:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-12 pt-8 text-center">
          <p className="text-muted-foreground text-sm font-inter">
            © 2024 Ayurveda Panchakarma Center. All rights reserved. | 
            <Link to="/privacy" className="hover:text-primary ml-1">Privacy Policy</Link> | 
            <Link to="/terms" className="hover:text-primary ml-1">Terms of Service</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;