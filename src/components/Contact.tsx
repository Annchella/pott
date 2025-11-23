import React, { useState } from "react";
import { Mail, Send, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";

// ✅ Your real EmailJS values
const EMAILJS_SERVICE_ID = "service_68jt6k5";            // from EmailJS dashboard (Service ID)
const EMAILJS_TEMPLATE_ID = "template_7fjwvwf";  // from EmailJS (Template ID)
const EMAILJS_PUBLIC_KEY = "C0m58ufjfpkZfpc-f";         // from EmailJS -> Account -> API Keys (Public Key)

const Contact: React.FC = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validate = () => {
    if (!formData.name.trim() || !formData.message.trim()) {
      setError("Please fill in your name and message.");
      return false;
    }
    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      setError("Please enter a valid email address.");
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setSending(true);

    // 👇 These keys MUST match your EmailJS template fields
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email || "no-reply@example.com",
      message: formData.message,
    };

    try {
      const result = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      console.log("EmailJS result:", result);

      toast({
        title: "Message sent!",
        description: "Thank you — I'll get back to you soon.",
      });

      setFormData({ name: "", email: "", message: "" });
    } catch (err: any) {
      console.error("EmailJS error:", err);
      const msg = err?.text || err?.message || "Something went wrong.";
      setError(msg);
      toast({
        title: "Send failed",
        description: msg,
      });
    } finally {
      setSending(false);
    }
  };

  const handleChange = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Get In Touch
          </span>
          <h2 className="mt-2 mb-4">Let's Work Together</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary" />
                Send Me a Message
              </CardTitle>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6" aria-live="polite">
                <div>
                  <Input
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    required
                    aria-label="Your name"
                  />
                </div>

                <div>
                  <Input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    aria-label="Your email"
                  />
                </div>

                <div>
                  <Textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    required
                    rows={5}
                    aria-label="Your message"
                  />
                </div>

                {error && <p className="text-sm text-red-500">{error}</p>}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full gap-2"
                  disabled={sending}
                  aria-disabled={sending}
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-8 pt-8 border-t text-center">
                <p className="text-muted-foreground mb-2">
                  Or reach me directly at:
                </p>
                <a
                  href="mailto:roufofficialcda@gmail.com"
                  className="text-primary hover:underline font-medium"
                >
                  roufofficialcda@gmail.com
                </a>
                
            

                <div className="mt-3 text-sm text-muted-foreground">Or message on WhatsApp</div>
                <div className="mt-2">
                  <a
                    href={`https://wa.me/918590468720?text=${encodeURIComponent("Hi Rouf, I want to discuss a project.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-green-600 text-white"
                    aria-label="Message on WhatsApp"
                  >
                    {/* WhatsApp icon inline */}
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.52 3.48A11.91 11.91 0 0 0 12 0C5.373 0 .01 5.373.01 12 0 14.096.544 16.085 1.57 17.79L0 24l6.34-1.66A11.93 11.93 0 0 0 12 24c6.627 0 12-5.373 12-12 0-1.99-.47-3.86-1.48-5.52zM12 21.5c-1.32 0-2.62-.34-3.76-.98l-.27-.16-3.77.99.99-3.67-.18-.29A9.5 9.5 0 1 1 21.5 12 9.48 9.48 0 0 1 12 21.5z" />
                    </svg>
                    WhatsApp
                  </a>
                
              </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
