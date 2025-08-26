import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-8 md:p-12">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Legal
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold font-heading text-foreground">
              Privacy Policy
            </h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Your privacy is important to us. It is Neuro 7's policy to respect your privacy regarding any information we may collect from you across our website.
            </p>
            <p className="text-sm text-muted-foreground mt-2">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>

          {/* Content */}
          <div className="space-y-16 text-lg text-muted-foreground leading-relaxed">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-heading text-primary">1. Information We Collect</h2>
              <p>
                We only collect information about you if we have a reason to do so–for example, to provide our Services, to communicate with you, or to make our Services better. We collect this information from three sources: if and when you provide information to us, automatically through operating our Services, and from outside sources.
              </p>
              <h3 className="text-xl font-semibold font-heading text-foreground">Log Data</h3>
              <p>
                When you visit our website, our servers may automatically log the standard data provided by your web browser. It may include your computer’s Internet Protocol (IP) address, your browser type and version, the pages you visit, the time and date of your visit, the time spent on each page, and other details.
              </p>
              <h3 className="text-xl font-semibold font-heading text-foreground">Personal Information</h3>
              <p>
                We may ask for personal information, such as your name, email, and phone number when you contact us through our contact form. This information is used solely for the purpose of responding to your inquiry.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-heading text-primary">2. How We Use Information</h2>
              <p>
                We use the information we collect in various ways, including to provide, operate, and maintain our website; improve, personalize, and expand our website; understand and analyze how you use our website; develop new products, services, features, and functionality; communicate with you for customer service and marketing purposes; and to find and prevent fraud.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-heading text-primary">3. Security of Your Information</h2>
              <p>
                The security of your personal information is important to us, but remember that no method of transmission over the Internet, or method of electronic storage, is 100% secure. While we strive to use commercially acceptable means to protect your personal information, we cannot guarantee its absolute security.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-heading text-primary">4. Changes to This Privacy Policy</h2>
              <p>
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-heading text-primary">5. Contact Us</h2>
              <p>
                If you have any questions about this Privacy Policy, please <Link to="/contact" className="text-primary hover:underline">contact us</Link>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;