"use client";

import { getLeadAttribution, trackLead } from "./lead-attribution";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.naviqbharat.com/api";
// const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001/api";

export interface ContactPayload {
  name: string;
  email?: string;
  phone: string;
  message?: string;
  source?: string;
  fleetSize?: number;
  businessName?: string;
  numberOfVehicles?: number;
  inquiryType: "fleet_inquiry" | "contact_us" | "product_inquiry";
  productOfInterest?: string;
}

// Helper to get or create session ID
export function getSessionId(): string {
  if (typeof window === "undefined") return "";
  let savedId = localStorage.getItem("nviq_session_id");
  if (!savedId) {
    savedId = "sess_" + Math.random().toString(36).substring(2, 15) + "_" + Date.now().toString(36);
    localStorage.setItem("nviq_session_id", savedId);
  }
  return savedId;
}

// Helper to parse UTM params
function getUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  return {
    source: params.get("utm_source") || "",
    medium: params.get("utm_medium") || "",
    campaign: params.get("utm_campaign") || "",
    term: params.get("utm_term") || "",
    content: params.get("utm_content") || ""
  };
}

// Helper to detect device info
function getDeviceInfo(): { browser: string; os: string; deviceType: string } {
  if (typeof window === "undefined") {
    return { browser: "Unknown", os: "Unknown", deviceType: "desktop" };
  }

  const ua = navigator.userAgent;
  let browser = "Unknown";
  let os = "Unknown";
  let deviceType = "desktop";

  // Browser detection
  if (ua.includes("Firefox")) browser = "Firefox";
  else if (ua.includes("Chrome")) browser = "Chrome";
  else if (ua.includes("Safari") && !ua.includes("Chrome")) browser = "Safari";
  else if (ua.includes("Edge")) browser = "Edge";

  // OS detection
  if (ua.includes("Windows")) os = "Windows";
  else if (ua.includes("Macintosh")) os = "macOS";
  else if (ua.includes("Linux")) os = "Linux";
  else if (ua.includes("Android")) os = "Android";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";

  // Device type
  if (/Mobi|Android|iPhone/i.test(ua)) {
    deviceType = "mobile";
  } else if (/Tablet|iPad/i.test(ua)) {
    deviceType = "tablet";
  }

  return { browser, os, deviceType };
}

// Initialize session on backend
export async function initSession(): Promise<void> {
  if (typeof window === "undefined") return;

  const sessionId = getSessionId();
  // Check if session has already been registered in this browsing context to avoid spamming
  const registered = sessionStorage.getItem("nviq_session_registered");
  if (registered === "true") return;

  const initialReferrer = document.referrer || "Direct";
  const utm = getUtmParams();
  const deviceInfo = getDeviceInfo();

  try {
    const response = await fetch(`${BASE_URL}/web/analytics/session`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sessionId,
        initialReferrer,
        utm,
        deviceInfo,
      }),
    });
    if (response.ok) {
      sessionStorage.setItem("nviq_session_registered", "true");
      console.log("📊 Session registered successfully:", sessionId);
    } else {
      console.error("❌ Failed to register session:", await response.text());
    }
  } catch (err) {
    console.error("❌ Error registering session:", err);
  }
}

// Track event on backend
export async function trackEvent(
  eventType: "click" | "page_view" | "form_view" | "form_submit",
  elementId?: string,
  elementText?: string
): Promise<void> {
  if (typeof window === "undefined") return;

  const sessionId = getSessionId();
  const pagePath = window.location.pathname;

  try {
    await fetch(`${BASE_URL}/web/analytics/event`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        sessionId,
        eventType,
        elementId: elementId || "",
        elementText: elementText || "",
        pagePath,
      }),
    });
    console.log(`📈 Event logged [${eventType}]: ${elementId || pagePath}`);
  } catch (err) {
    console.error("❌ Error logging session event:", err);
  }
}

// Submit Inquiry (Lead/Contact)
export async function submitInquiry(payload: {
  inquiryType: "fleet_inquiry" | "contact_us" | "product_inquiry";
  fullName: string;
  email: string;
  phoneNumber: string;
  message?: string;
  businessName?: string;
  numberOfVehicles?: number;
  fleetSize?: number;
  productOfInterest?: string;
  sourceElement?: string;
  rtoWork?: {
    slug: string;
    label: string;
    group?: "vehicle" | "licence" | "commercial" | "other";
  };
  rtoCode?: string;
}): Promise<{ success: boolean; message: string; inquiryId?: string }> {
  const sessionId = getSessionId();
  const sourcePage = typeof window !== "undefined" ? window.location.pathname : "";

  const body = {
    ...payload,
    sessionId,
    sourcePage,
    attribution: getLeadAttribution(),
    productOfInterest: payload.productOfInterest || "gps_fleet_tracking",
  };

  try {
    const response = await fetch(`${BASE_URL}/web/inquiries`, {
      method: "POST",
      // The visitor is switching to WhatsApp at this moment; keep the request alive.
      keepalive: true,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    if (response.ok && data.success) {
      trackLead("quote_submit", payload.sourceElement || payload.inquiryType);
      return {
        success: true,
        message: data.message || "Inquiry recorded successfully.",
        inquiryId: data.inquiryId,
      };
    } else {
      return {
        success: false,
        message: data.message || "Failed to submit inquiry. Please check details and try again.",
      };
    }
  } catch (err) {
    console.error("❌ Error submitting inquiry:", err);
    return {
      success: false,
      message: "Network error. Please try again later.",
    };
  }
}

/**
 * Optional documents (ID proof, RC, insurance...) for an inquiry that already exists.
 * Sent as multipart/form-data: fields idType, vehicleNumber, and one or more "files".
 * The inquiry itself is always saved first by submitInquiry, so a failed upload never
 * loses the lead.
 * Backend: nviqbackend modules/fleet/inquiry/inquiryDocuments.ts. Max 5 files, 5 MB
 * each (JPEG, PNG, WEBP, HEIC, PDF); only the same sessionId that created the inquiry,
 * within 1 hour of it.
 */
export async function uploadInquiryDocuments(
  inquiryId: string,
  data: { idType?: string; vehicleNumber?: string; files: File[] }
): Promise<{ success: boolean; message: string }> {
  const form = new FormData();
  form.append("sessionId", getSessionId());
  if (data.idType) form.append("idType", data.idType);
  if (data.vehicleNumber) form.append("vehicleNumber", data.vehicleNumber);
  data.files.forEach((f) => form.append("files", f, f.name));

  try {
    const response = await fetch(`${BASE_URL}/web/inquiries/${encodeURIComponent(inquiryId)}/documents`, {
      method: "POST",
      body: form,
    });
    const json = await response.json().catch(() => ({}));
    if (response.ok && json.success !== false) {
      trackLead("documents_upload", "rto_service_inquiry");
      return { success: true, message: json.message || "Documents uploaded." };
    }
    return { success: false, message: json.message || "Upload failed." };
  } catch (err) {
    console.error("❌ Error uploading inquiry documents:", err);
    return { success: false, message: "Network error." };
  }
}

// Subscribe Newsletter
export async function subscribeNewsletter(email: string): Promise<{ success: boolean; message: string }> {
  const sessionId = getSessionId();

  try {
    const response = await fetch(`${BASE_URL}/web/newsletter`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        sessionId,
      }),
    });

    const data = await response.json();
    if (response.ok && data.success) {
      return {
        success: true,
        message: data.message || "Subscribed successfully.",
      };
    } else {
      return {
        success: false,
        message: data.message || "Failed to subscribe. Please try again.",
      };
    }
  } catch (err) {
    console.error("❌ Error subscribing to newsletter:", err);
    return {
      success: false,
      message: "Network error. Please try again later.",
    };
  }
}

// ── RTO Partner Leads API ────────────────────────────────────────────────────

export interface RtoPartnerLeadPayload {
  fullName: string;
  phone: string;
  altPhone?: string;
  email?: string;
  businessName?: string;
  businessType?: "individual_agent" | "registered_agency" | "dealership" | "driving_school" | "other";
  primaryRtoCode?: string;
  primaryRtoName?: string;
  state?: string;
  city?: string;
  monthlyPassingVolume?: "1-10" | "11-30" | "31-75" | "75+";
  estimatedFleetSize?: number;
  hasOwnTechnicians?: boolean;
  currentVltdBrand?: string;
  preferredContactMode?: "whatsapp" | "phone_call" | "email";
  message?: string;
  sourceElement?: string;
  website?: string; // honeypot
}

export async function submitRtoPartnerLead(
  payload: RtoPartnerLeadPayload
): Promise<{ success: boolean; message: string; leadId?: string; isExisting?: boolean }> {
  const attribution = getLeadAttribution();
  const firstTouch = attribution.firstTouch;
  const currentUtm = getUtmParams();
  // Prefer the first-touch source: the visitor often lands from Google on one page
  // and submits the form on another, by which time the UTM params are gone.
  const utmParams = firstTouch?.utm.source ? firstTouch.utm : currentUtm;
  const sourcePage = attribution.sourcePage;
  const referrerUrl = firstTouch?.referrer || (typeof document !== "undefined" ? document.referrer : "");

  const body = {
    ...payload,
    sourcePage,
    referrerUrl,
    utmParams,
    attribution,
  };

  try {
    const response = await fetch(`${BASE_URL}/web/rto-partner-leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    if (response.ok && data.success) {
      trackLead("partner_lead_submit", payload.sourceElement || "rto_partner_form");
      return {
        success: true,
        message: data.message || "Application submitted successfully.",
        leadId: data.leadId,
        isExisting: data.isExisting,
      };
    } else {
      return {
        success: false,
        message: data.message || "Failed to submit partner application. Please try again.",
      };
    }
  } catch (err) {
    console.error("❌ Error submitting RTO partner lead:", err);
    return {
      success: false,
      message: "Network error. Please check your internet and try again.",
    };
  }
}

export async function fetchRtoPartnerLeads(
  queryParams: Record<string, string | number | boolean> = {},
  token?: string
): Promise<{ success: boolean; data?: unknown[]; pagination?: unknown; message?: string }> {
  const params = new URLSearchParams();
  Object.entries(queryParams).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== "") params.append(k, String(v));
  });

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  try {
    const response = await fetch(`${BASE_URL}/web/rto-partner-leads?${params.toString()}`, {
      method: "GET",
      headers,
    });
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("❌ Error fetching RTO partner leads:", err);
    return { success: false, message: "Network error fetching leads" };
  }
}

export async function updateRtoPartnerLead(
  id: string,
  updates: Record<string, unknown>,
  token?: string
): Promise<{ success: boolean; data?: unknown; message?: string }> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  try {
    const response = await fetch(`${BASE_URL}/web/rto-partner-leads/${id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(updates),
    });
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("❌ Error updating RTO partner lead:", err);
    return { success: false, message: "Network error updating lead" };
  }
}

export async function deleteRtoPartnerLead(
  id: string,
  permanent: boolean = false,
  token?: string
): Promise<{ success: boolean; message?: string }> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;

  try {
    const response = await fetch(
      `${BASE_URL}/web/rto-partner-leads/${id}${permanent ? "?permanent=true" : ""}`,
      {
        method: "DELETE",
        headers,
      }
    );
    const data = await response.json();
    return data;
  } catch (err) {
    console.error("❌ Error deleting RTO partner lead:", err);
    return { success: false, message: "Network error deleting lead" };
  }
}

