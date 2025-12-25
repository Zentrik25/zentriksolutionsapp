import { IdCard, Mail, MapPin, PhoneCall } from "lucide-react";
import { useState, ChangeEvent, FormEvent } from "react";

const API_BASE = import.meta.env.VITE_API_BASE_URL as string;

interface ContactForm {
  name: string;
  email: string;
  company: string;
  message: string;
}

type ToastType = "success" | "error";

interface Toast {
  type: ToastType;
  text: string;
}

function Contact() {
  const [form, setForm] = useState<ContactForm>({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const payload: Record<string, string> = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };

    if (form.company.trim()) {
      payload.company = form.company.trim();
    }

    if (!payload.name || !payload.email || !payload.message) {
      setToast({
        type: "error",
        text: "Please complete all required fields.",
      });
      return;
    }

    if (!isValidEmail(payload.email)) {
      setToast({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Request failed with ${response.status}`);
      }

      setToast({
        type: "success",
        text: "Message sent successfully. We will contact you shortly.",
      });

      setForm({
        name: "",
        email: "",
        company: "",
        message: "",
      });
    } catch {
      setToast({
        type: "error",
        text: "Unable to send message. Please try again later.",
      });
    } finally {
      setLoading(false);
      setTimeout(() => setToast(null), 3000);
    }
  }

  return (
    <section className="section section-white">
      <div className="container container-lg">
        <h1 className="section-title">Contact Zentrik Solutions</h1>

        <p className="section-lead">
          Reach out to discuss compliant WhatsApp communication systems,
          integrations, or operational requirements. We engage with serious,
          legitimate business inquiries only.
        </p>

        <div className="grid grid-auto">
          {/* CONTACT DETAILS */}
          <div className="card">
            <h3 className="icon-heading">
              <IdCard />
              <span>Contact Information</span>
            </h3>

            <p>
              <strong>
                <PhoneCall /> Phone
              </strong>
              <br />
              <a href="tel:+263773934610">+263 773 934 610</a>
            </p>

            <p>
              <strong>
                <Mail /> Email
              </strong>
              <br />
              <a href="mailto:info@zentriksolutions.com">
                info@zentriksolutions.com
              </a>
            </p>

            <p>
              <strong>
                <MapPin /> Physical Address
              </strong>
              <br />
              6432 Chikanga 3
              <br />
              Mutare, Zimbabwe
            </p>

            <p style={{ marginTop: "1rem" }}>
              Office visits are by appointment only.
            </p>
          </div>

          {/* CONTACT FORM */}
          <div className="card">
            <h3 className="icon-heading">
              <Mail />
              <span>Send Us a Message</span>
            </h3>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Business Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Company (optional)</label>
                <input
                  name="company"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-primary contact-submit ${
                  loading ? "is-loading" : ""
                }`}
                disabled={loading}
              >
                {loading ? "Sending…" : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>

      {toast && (
        <div
          className={`toast ${
            toast.type === "success" ? "toast-success" : "toast-error"
          }`}
        >
          {toast.text}
        </div>
      )}
    </section>
  );
}

export default Contact;
