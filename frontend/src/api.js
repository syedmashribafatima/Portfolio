// Contact form submission via Formspree — no backend or database needed.
//
// Setup:
// 1. Create a free form at https://formspree.io (takes ~1 minute).
// 2. Copy the form ID it gives you (the part after /f/ in your form's endpoint).
// 3. Put it in frontend/.env as VITE_FORMSPREE_ID=your_form_id
//
// Formspree emails every submission straight to the address you signed up
// with, and also keeps a copy in your Formspree dashboard.

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;

export async function submitContactForm(payload) {
  if (!FORMSPREE_ID) {
    throw new Error(
      "Contact form isn't configured yet — add VITE_FORMSPREE_ID to frontend/.env (see src/api.js for setup steps)."
    );
  }

  const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const errorMsg =
      data?.errors?.map((e) => e.message).join(", ") || "Failed to send message. Please try again.";
    throw new Error(errorMsg);
  }

  return res.json();
}
