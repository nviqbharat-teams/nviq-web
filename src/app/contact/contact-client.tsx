"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { submitInquiry, trackEvent } from "@/lib/api";
import { SitePage, PageHero, Sec } from "@/components/theme";
import { SALES_PHONES_DISPLAY, SUPPORT_PHONE_DISPLAY, whatsappHref } from "@/lib/contact";
import { getRefCode, trackLead } from "@/lib/lead-attribution";
import { PhoneText } from "@/components/phone-text";

export default function ContactClient() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", fleet: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    trackEvent("form_view", "contact-page-load", "Loaded Contact Us page");
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    let fleetSizeNum = 0;
    if (form.fleet) {
      if (form.fleet === "1-5") fleetSizeNum = 5;
      else if (form.fleet === "6-20") fleetSizeNum = 20;
      else if (form.fleet === "21-50") fleetSizeNum = 50;
      else if (form.fleet === "51-200") fleetSizeNum = 200;
      else if (form.fleet === "200+") fleetSizeNum = 250;
    }

    const payload = {
      inquiryType: "contact_us" as const,
      fullName: form.name.trim(),
      email: form.email.trim(),
      phoneNumber: form.phone.trim(),
      message: form.message.trim() || "No additional message.",
      fleetSize: fleetSizeNum,
      sourceElement: "contact-form",
      productOfInterest: "general",
    };

    // Open WhatsApp inside the tap itself (phones block it after an await) while the
    // inquiry is saved at the same time.
    const digits = form.phone.replace(/\D/g, "").slice(-10);
    const saving = submitInquiry(payload);
    trackLead("whatsapp_click", "contact-form", "form");
    window.open(
      whatsappHref(
        `Hi NViQ, I sent a message from the Contact page.\nName: ${form.name.trim()}${form.fleet ? `\nFleet size: ${form.fleet}` : ""}${form.message.trim() ? `\nMessage: ${form.message.trim()}` : ""}\nMy number: ${digits}\n(Ref: ${getRefCode()})`
      ),
      "_blank"
    );

    const res = await saving;
    setLoading(false);
    if (res.success) {
      setSubmitted(true);
      trackEvent("form_submit", "contact-us-submit", "Submitted Contact Us form successfully");
      setForm({ name: "", phone: "", email: "", fleet: "", message: "" });
    } else {
      setErrorMsg(res.message || "Failed to send message. Please try again.");
    }
  };

  return (
    <SitePage>
      <PageHero
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        label="Contact"
        title="Get in touch"
        intro="Our team replies Monday to Saturday, 9 am to 7 pm. Send a message and we will call you back."
      />
      <Sec tone="white">
        <div className="hm-contact-grid">
          <div className="hm-contact-info">
            <div>
              <h2 className="hm-contact-h">Visit us</h2>
              <p>Come say hello at our office HQ.</p>
              <a
                href="https://maps.google.com/?q=NVIQ+BHARAT+TECHNOLOGY+PRIVATE+LIMITED+Wonder+Mall+Company+Bagh+Road+Katla+Sector+7+Alwar+Rajasthan+301001"
                target="_blank"
                rel="noopener noreferrer"
                className="hm-link"
              >
                NVIQ BHARAT TECHNOLOGY PRIVATE LIMITED
                <br />
                320, 3rd floor, Wonder Mall, Company Bagh Road, Katla, Sector 7, Alwar, Rajasthan 301001
              </a>
            </div>
            <div>
              <h2 className="hm-contact-h">Chat to us</h2>
              <p>Our friendly team is here to help.</p>
              <a href="mailto:team@naviqbharat.com" className="hm-link">
                team@naviqbharat.com
              </a>
            </div>
            {/* Phone numbers are text only, not tappable or copyable */}
            <div>
              <h2 className="hm-contact-h">Phone</h2>
              <p>Mon–Sat, 9 AM–7 PM IST</p>
              <p>
                Sales:{" "}
                {SALES_PHONES_DISPLAY.map((n, i) => (
                  <span key={n}>
                    {i > 0 && ", "}
                    <PhoneText number={n} className="font-semibold" />
                  </span>
                ))}
              </p>
              <p>
                Support: <PhoneText number={SUPPORT_PHONE_DISPLAY} className="font-semibold" />
              </p>
            </div>
          </div>

          <div className="hm-form hm-form--stack">
            {submitted ? (
              <div role="status">
                <h2 className="hm-form-heading">We&apos;ve got your message</h2>
                <p className="hm-form-sub">
                  Your details are saved and WhatsApp is opening with your message. The respective NViQ team will connect with you on your phone number or email.
                </p>
                <button
                  type="button"
                  className="hm-btn"
                  style={{ marginTop: "1.2rem" }}
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", phone: "", email: "", fleet: "", message: "" });
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h2 className="hm-form-heading">Send us a message</h2>
                <p className="hm-form-sub">We&apos;ll reply within 24-48 hours during business days.</p>
                <div className="hm-form-grid">
                  {errorMsg && (
                    <p className="hm-form-error" role="alert">
                      {errorMsg}
                    </p>
                  )}
                  <div className="hm-field">
                    <label htmlFor="contact-name">Full name *</label>
                    <input id="contact-name" name="name" type="text" placeholder="Ramesh Kumar" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="hm-field">
                    <label htmlFor="contact-phone">Phone number *</label>
                    <input id="contact-phone" name="phone" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} required />
                  </div>
                  <div className="hm-field">
                    <label htmlFor="contact-email">Email address *</label>
                    <input id="contact-email" name="email" type="email" placeholder="you@gmail.com" value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="hm-field">
                    <label htmlFor="contact-fleet">Fleet size</label>
                    <select id="contact-fleet" name="fleet" value={form.fleet} onChange={handleChange}>
                      <option value="">Select fleet size</option>
                      <option value="1-5">1–5 vehicles</option>
                      <option value="6-20">6–20 vehicles</option>
                      <option value="21-50">21–50 vehicles</option>
                      <option value="51-200">51–200 vehicles</option>
                      <option value="200+">200+ vehicles</option>
                    </select>
                  </div>
                  <div className="hm-field hm-field--wide">
                    <label htmlFor="contact-message">Message</label>
                    <textarea id="contact-message" name="message" rows={4} placeholder="Tell us about your fleet or ask us anything..." value={form.message} onChange={handleChange} />
                  </div>
                  <div className="hm-consent">
                    <input id="contact-consent" name="consent" type="checkbox" required />
                    <label htmlFor="contact-consent">
                      I agree to receive more operational notifications and agree to the{" "}
                      <Link href="/privacy-policy" className="hm-link">
                        Privacy Policy
                      </Link>
                      .
                    </label>
                  </div>
                  <button type="submit" className="hm-btn hm-form-submit" disabled={loading} aria-busy={loading}>
                    {loading ? "Sending…" : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Sec>
    </SitePage>
  );
}
