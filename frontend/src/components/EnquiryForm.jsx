import { useState } from "react";
import { toast } from "sonner";
import { Send } from "lucide-react";

const TYPE_OPTIONS = [
  { value: "free_trial", label: "Free Trial Class" },
  { value: "corporate", label: "Corporate Workshop" },
  { value: "institutional", label: "Institutional / Law Enforcement" },
  { value: "general", label: "General Enquiry" },
];

// Leads are delivered by email via Web3Forms (https://web3forms.com) — no backend.
// Get a free access key (just enter your email, no account needed) and set it as
// REACT_APP_WEB3FORMS_KEY in frontend/.env, then restart the dev server.
const WEB3FORMS_KEY = process.env.REACT_APP_WEB3FORMS_KEY;
const CONTACT_EMAIL = "kravmaga.assam@gmail.com";

export default function EnquiryForm({ type = "general", sourcePage = "", heading = "Send an Enquiry", subheading, lockType = false, testid = "enquiry" }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", type, subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!WEB3FORMS_KEY) {
      toast.error(`Form not configured yet. Please email us at ${CONTACT_EMAIL}.`);
      return;
    }
    setLoading(true);
    try {
      const typeLabel = TYPE_OPTIONS.find((o) => o.value === form.type)?.label || form.type;
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          from_name: "360 Degree Secure — Website",
          subject: form.subject || `New ${typeLabel} enquiry`,
          name: form.name,
          email: form.email,
          phone: form.phone,
          enquiry_type: typeLabel,
          message: form.message,
          source_page: sourcePage || window.location.pathname,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Enquiry received. Our team will reach out shortly.");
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
      <button type="submit" disabled={loading} className="btn-amber mt-6 w-full sm:w-auto crosshair disabled:opacity-60" data-testid={`${testid}-submit`}>
        {loading ? "Sending…" : "Submit Enquiry"} <Send className="w-4 h-4" />
      </button>
    </form>
  );
}
