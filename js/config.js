/* ==========================================================================
   Oculiz site config. The only file you need to edit to go live.

   waitlistEndpoint
     The web-app URL of the Oculiz waitlist Google Sheet's Apps Script
     (https://script.google.com/macros/s/…/exec; see site-backend/waitlist.gs).
     Every sign-up becomes a row in that sheet. Leave it empty and:
       - opened from your computer (file:// or localhost) the form shows the
         confirmation but only keeps the email in this browser.
       - on the live site the form falls back to opening a pre-filled email
         to fallbackEmail, so no signup is ever lost.
   ========================================================================== */
window.OCULIZ_CONFIG = {
  waitlistEndpoint: "https://script.google.com/macros/s/AKfycbwkM11nhWtvAfSk344z4cZqiwLek0VZiTy42yt9B2WCiUXu6BY_UFdyDSDem5Wf1W0D/exec",
  fallbackEmail: "hello@oculiz.com",
};
