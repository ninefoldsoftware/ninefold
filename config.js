/**
 * Ninefold - Site Configuration / Hooks
 * --------------------------------------
 * Edit this file to customize your site.
 * All personal/contact details and branding hooks live here.
 */

window.SITE_CONFIG = {
  // Branding
  siteName: "Ninefold",
  tagline: "Lead generation solutions that grow your business.",
  // Place your logo file in the project (e.g. /assets/logo.png) and set the path here.
  // Leave empty "" to show the site name as text logo.
  logo: {
    src: "", // e.g. "assets/logo.png"
    alt: "Ninefold logo",
    width: 140, // px
  },
  // Place your favicon file in the project (e.g. /assets/favicon.png) and set the path here.
  favicon: "", // e.g. "assets/favicon.png"

  // Hero
  hero: {
    eyebrow: "Lead generation solutions",
    headline: "Turn interest into real leads.",
    subheadline:
      "Ninefold builds smart lead generation solutions — from capture forms to conversion-focused pages — so your business gets more qualified enquiries.",
    primaryCtaLabel: "Contact Us",
    secondaryCtaLabel: "Email Us",
  },

  // Query form (shown at the beginning of the site)
  // This is a static-site-friendly form. If "endpoint" is empty, it opens the
  // visitor's email app (mailto) using the contact.email below.
  // To collect submissions automatically, use an open-source/self-hosted or
  // static-form endpoint (e.g. Formspree, Basin, Getform) and paste it here.
  queryForm: {
    enabled: true,
    title: "Get a free enquiry",
    subtitle: "Share a few details and we'll get back to you soon.",
    nameLabel: "Your name",
    contactLabel: "Phone or email",
    messageLabel: "What do you need help with?",
    messagePlaceholder: "e.g. I want more leads for my business...",
    submitLabel: "Send enquiry",
    endpoint: "", // e.g. "https://formspree.io/f/yourFormId"
    mailSubject: "New lead enquiry - Ninefold website",
    successMessage: "Thanks! We'll be in touch soon.",
    errorMessage: "Something went wrong. Please call or email us directly.",
  },

  // Services / Showcase
  services: [
    {
      title: "Lead Capture Systems",
      description:
        "Custom forms and landing experiences designed to capture the right prospects.",
    },
    {
      title: "Conversion-Focused Pages",
      description:
        "Clear, persuasive pages built to turn visitors into real enquiries.",
    },
    {
      title: "Funnels That Work",
      description:
        "Simple journeys that guide potential customers from first click to contact.",
    },
    {
      title: "Track & Improve",
      description:
        "Practical setup and refinements so you can see what works and grow confidently.",
    },
  ],

  // Contact (hooks)
  contact: {
    phone: "8420361178",
    phoneDisplay: "+91 84203 61178",
    // WhatsApp number in international format without + or spaces (e.g. 918420361178).
    // Leave empty to auto-derive from phone.
    whatsapp: "918420361178",
    whatsappMessage: "Hi, I'm interested in lead generation solutions for my business.",
    email: "ninefoldsoftworks@gmail.com",
    ctaMessage: "Ready to get more leads? Let's talk.",
  },

  // Footer
  footer: {
    note: "Built to grow your business.",
  },
};
