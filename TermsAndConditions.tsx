import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

const TermsAndConditions = () => {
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
              Terms of Service
            </h1>
            <p className="text-lg text-muted-foreground mt-4 max-w-2xl mx-auto">
              Please read these terms of service carefully before using our website and services operated by Neuro 7.
            </p>
            <p className="text-sm text-muted-foreground mt-2">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>

          {/* Content */}
          <div className="space-y-16 text-lg text-muted-foreground leading-relaxed">
            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-heading text-primary">1. Conditions of Use</h2>
              <p>
                By using this website, you certify that you have read and reviewed this Agreement and that you agree to comply with its terms. If you do not want to be bound by the terms of this Agreement, you are advised to leave the website accordingly. Neuro 7 only grants use and access of this website, its products, and its services to those who have accepted its terms.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-heading text-primary">2. Privacy Policy</h2>
              <p>
                Before you continue using our website, we advise you to read our <Link to="/privacy" className="text-primary hover:underline">privacy policy</Link> regarding our user data collection. It will help you better understand our practices.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-heading text-primary">3. Intellectual Property</h2>
              <p>
                You agree that all materials, products, and services provided on this website are the property of Neuro 7, its affiliates, directors, officers, employees, agents, suppliers, or licensors including all copyrights, trade secrets, trademarks, patents, and other intellectual property. You also agree that you will not reproduce or redistribute the Neuro 7’s intellectual property in any way.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-heading text-primary">4. Limitation on Liability</h2>
              <p>
                Neuro 7 is not liable for any damages that may occur to you as a result of your misuse of our website. Neuro 7 reserves the right to edit, modify, and change this Agreement at any time. We shall let our users know of these changes through electronic mail. This Agreement is an understanding between Neuro 7 and the user, and this supersedes and replaces all prior agreements regarding the use of this website.
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold font-heading text-primary">5. Governing Law</h2>
              <p>
                By visiting this website, you agree that the laws of India, without regard to principles of conflict laws, will govern these terms and conditions, or any dispute of any sort that might come between Neuro 7 and you, or its business partners and associates.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;