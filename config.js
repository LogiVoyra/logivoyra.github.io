/* Set approved=true ONLY after the company owner has approved the statement and
   supplied the signed PDF, authorized details and consent for publication. */
window.LOGIVOYRA_CONFIG = {
  contact: "", // Public, authorized project contact (email or other business contact)
  verification: {
    approved: false,
    owner: "",
    position: "",
    statement: "",
    date: "",
    businessContact: "",
    signature: "", // e.g. 'Included in the signed PDF' ONLY if supplied
    pdf: "" // e.g. 'documents/official-confirmation.pdf'
  }
};
