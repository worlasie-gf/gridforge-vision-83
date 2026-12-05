import { type ChangeEvent, type FormEvent, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { CONTACT_MAILTO_URL, GOOGLE_APPS_SCRIPT_URL } from "@/lib/contact";

type ContactFormState = {
  name: string;
  email: string;
  company: string;
  message: string;
};

const initialFormState: ContactFormState = {
  name: "",
  email: "",
  company: "",
  message: "",
};

const ContactSection = () => {
  const [formData, setFormData] = useState(initialFormState);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleFieldChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.company.trim() ||
      !formData.message.trim()
    ) {
      setStatusMessage("Please fill out all fields before submitting.");
      return;
    }

    setIsSubmitting(true);
    setStatusMessage("Submitting...");

    try {
      await fetch(GOOGLE_APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          ...formData,
          submittedAt: new Date().toISOString(),
          source: "GridForge website",
        }),
      });

      setFormData(initialFormState);
      setStatusMessage("Thanks - your request was submitted.");
      toast({
        title: "Request submitted",
        description: "Thanks - GridForge will follow up soon.",
      });
    } catch {
      setStatusMessage("Something went wrong. Please try again.");
      toast({
        title: "Submission failed",
        description: "Please try again, or contact GridForge by email.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 md:py-24 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-display font-bold tracking-tight mb-4 text-foreground">
            Tell us what you're working on
          </h1>
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
            A program to verify or a workflow to automate, we'll tell you honestly what it would take.
          </p>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 shadow-sm">
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="contact-name">Name</Label>
                <Input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-company">Company</Label>
                <Input
                  id="contact-company"
                  name="company"
                  autoComplete="organization"
                  value={formData.company}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message">Message</Label>
                <Textarea
                  id="contact-message"
                  name="message"
                  className="min-h-28 resize-y"
                  value={formData.message}
                  onChange={handleFieldChange}
                  required
                />
              </div>

              {statusMessage ? (
                <p className="text-sm text-muted-foreground" aria-live="polite">
                  {statusMessage}
                </p>
              ) : null}

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <a
                  href={CONTACT_MAILTO_URL}
                  className="inline-flex h-11 items-center justify-center rounded-full border border-border bg-card px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  Contact us
                </a>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-60 glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                >
                  {isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;