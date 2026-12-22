import { useState } from "react";
import { toast } from "sonner";
import { Send, CheckCircle2 } from "lucide-react";

// label: names the enquiry in the email's subject line and body, so whoever reads the
// inbox can tell the forms apart. thanks: the message the visitor sees after sending.
const TYPE_OPTIONS = [
  { value: "free_trial", label: "Free Trial Class", thanks: "Thank you! We'll call you shortly to book your free trial class." },
  { value: "corporate", label: "Corporate Workshop", thanks: "Thank you! We'll get in touch to plan a workshop for your team." },
  { value: "combat", label: "Combat & Self-Defence Workshop", thanks: "Thank you! We'll get in touch to plan your self-defence workshop." },
  { value: "institutional", label: "Institutional / Law Enforcement", thanks: "Thank you! Our team will contact you to discuss your training requirements." },
  { value: "general", label: "General Enquiry", thanks: "Thank you! We usually respond within one business day." },
];

// Leads are delivered by email via Web3Forms (https://web3forms.com) — no backend.
// Get a free access key (just enter your email, no account needed) and set it as
// REACT_APP_WEB3FORMS_KEY in frontend/.env, then restart the dev server.
const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_KEY;
const CONTACT_EMAIL = "kravmaga.assam@gmail.com";

export default function EnquiryForm({ type = "general", sourcePage = "", heading = "Send an Enquiry", subheading, lockType = false, testid = "enquiry" }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", type, subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  // After a successful submission: the thank-you for the form type that was sent. The button shows
  // a thank-you until the visitor starts a new enquiry. Kept here because the form resets its type.
  const [sent, setSent] = useState(null);

  // A locked form always reports its own type, even if the page changes it after load (Workshops tabs).
  const option = TYPE_OPTIONS.find((o) => o.value === (lockType ? type : form.type)) || TYPE_OPTIONS[TYPE_OPTIONS.length - 1];

  const set = (k) => (e) => {
    setSent(null);
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!WEB3FORMS_KEY) {
      toast.error(`Form not configured yet. Please email us at ${CONTACT_EMAIL}.`);
      return;
    }
    setLoading(true);
    try {
      // The form name always leads the subject line, so the inbox shows which form was used at a glance.
      const subject = `[${option.label}] ${form.subject || "New website enquiry"}`;
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: "360 Degree Secure — Website",
          subject,
          // Fields appear in the email in this order.
          enquiry_type: option.label,
          form: `${heading} (${window.location.pathname})`,
          name: form.name,
          phone: form.phone,
          email: form.email,
          visitor_subject: form.subject || "—",
          message: form.message || "—",
          source_page: sourcePage || window.location.pathname,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success(option.thanks);
        setSent(option.thanks);
        setForm({ name: "", email: "", phone: "", type, subject: "", message: "" });
      } else {
        toast.error(data.message || "Submission failed. Please try again.");
      }
    } catch (err) {
      toast.error(`Network error. Please try again or email ${CONTACT_EMAIL}.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="bg-[#151515] border border-white/10 p-6 md:p-8" data-testid={`${testid}-form`}>
      <h3 className="font-display text-3xl md:text-4xl mb-1">{heading}</h3>
      {subheading && <p className="text-white/50 text-sm mb-6">{subheading}</p>}
      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <div>
          <label className="tac-label">Full Name</label>
          <input className="tac-input" required value={form.name} onChange={set("name")} placeholder="John Doe" data-testid={`${testid}-name`} />
        </div>
        <div>
          <label className="tac-label">Phone</label>
          <input className="tac-input" required value={form.phone} onChange={set("phone")} placeholder="+91 98xxxxxxx" data-testid={`${testid}-phone`} />
        </div>
        <div className="sm:col-span-2">
          <label className="tac-label">Email</label>
          <input type="email" className="tac-input" required value={form.email} onChange={set("email")} placeholder="you@email.com" data-testid={`${testid}-email`} />
        </div>
        {!lockType && (
          <div className="sm:col-span-2">
            <label className="tac-label">Enquiry Type</label>
            <select className="tac-input" value={form.type} onChange={set("type")} data-testid={`${testid}-type`}>
              {TYPE_OPTIONS.map((o) => <option key={o.value} value={o.value} className="bg-[#151515]">{o.label}</option>)}
            </select>
          </div>
        )}
        <div className="sm:col-span-2">
          <label className="tac-label">Subject</label>
          <input className="tac-input" value={form.subject} onChange={set("subject")} placeholder="What is this about?" data-testid={`${testid}-subject`} />
        </div>
        <div className="sm:col-span-2">
          <label className="tac-label">Message</label>
          <textarea className="tac-input min-h-[120px] resize-y" value={form.message} onChange={set("message")} placeholder="Tell us about your requirement…" data-testid={`${testid}-message`} />
        </div>
      </div>
      <button type="submit" disabled={loading || !!sent} aria-live="polite" className={`btn-amber mt-6 w-full sm:w-auto crosshair ${sent ? "" : "disabled:opacity-60"}`} data-testid={`${testid}-submit`}>
        {sent ? (
          <>Thank you! We'll be in touch soon <CheckCircle2 className="w-4 h-4" /></>
        ) : (
          <>{loading ? "Sending…" : "Submit Enquiry"} <Send className="w-4 h-4" /></>
        )}
      </button>
      {sent && (
        <p className="text-white/70 text-sm mt-4" role="status" data-testid={`${testid}-thanks`}>{sent}</p>
      )}
    </form>
  );
}
