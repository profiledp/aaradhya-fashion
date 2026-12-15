Aaradhya Mart PWA setup

Replace the repository root index.html with this package index.html and add manifest.json, service-worker.js, and icons/ folder. Keep files at repository root (same level as index.html). GitHub Pages site URL: https://profiledp.github.io/Aaradhya_F/

PWA installation requires HTTPS and a supported browser. Service worker caching is basic and intentionally only same-origin. Live GitHub/Firebase behavior was not tested.


DESIGN UPDATE (December 2026)
- Added redesign.css as a visual layer across all HTML pages.
- Existing page structure, JavaScript IDs, localStorage keys, Firebase project configuration, cart and checkout workflows are retained.
- Public-facing A-Print labels were changed to Printing Services; internal store identifiers used by existing order flows remain unchanged for compatibility.
- Service worker cache version advanced to v5 and redesign.css added to core assets.
\n\nUPI PAYMENT (WHATSAPP SCREENSHOT - NO FIREBASE STORAGE)\n- payment.html is a separate UPI payment page.\n- Merchant QR image is stored at assets/upi-qr.png.\n- Customer enters UTR and payer name; WhatsApp opens with order/payment details.\n- Customer must manually attach the payment screenshot in WhatsApp before sending.\n- No payment screenshot is uploaded to Firebase Storage.\n- Admin must check actual merchant-account credit before marking UPI Verified.\n- COD requests 20% UPI advance; Online requests 100% UPI.\n

FINAL QA UPDATE (No Animation)
- Disabled animation and transitions on checkout, payment, admin, tracking and My Orders pages.
- Checkout saves a serializable local copy of the order (string timestamp, not Firestore FieldValue).
- Payment status is initialized in the public orderTracking record.
- Admin Verify/Reject updates the private order and public tracking payment status in one Firestore batch.
- My Orders and Track Order display the payment verification status.
- Firestore Rules file included; publish it in Firebase Console > Firestore Database > Rules before testing.
- Customer still manually attaches and sends the payment screenshot in WhatsApp. Website cannot detect WhatsApp Send completion.

PAYMENT SLIP UPDATE (14-Dec-2026)
- Payment page now has separate Save Slip and Print Slip actions.
- Save Slip downloads a self-contained HTML copy of the order receipt.
- The downloaded HTML slip can be opened later and printed or saved as PDF from the browser print dialog.
- Print Slip opens the browser print dialog with only the order receipt visible.
- Removed the WhatsApp return-and-confirm step; sending the WhatsApp message is no longer followed by an extra website confirmation button.
- Payment page motion/animation effects are disabled; the layout is static.
