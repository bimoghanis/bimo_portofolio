import cvEnglish from "../assets/CV-Bimo-Ghanis-EN.pdf";
import cvIndonesian from "../assets/CV-Bimo-Ghanis-ID.pdf";

/* Contact details and profile links used by the 解放 game mode. */
export const email = "bimoghanis@gmail.com";

const greeting = "Hi Bimo, I would like to connect with you regarding an opportunity.";

export const mailtoLink = `mailto:${email}?subject=${encodeURIComponent("Opportunity / Collaboration Inquiry")}&body=${encodeURIComponent(greeting)}`;
export const whatsappLink = `https://wa.me/6287781379800?text=${encodeURIComponent(greeting)}`;
export const linkedinLink = "https://www.linkedin.com/in/bimo-ghanis-surya-putra-wibowo-967667217";
export const githubLink = "https://github.com/bimoghanis";

export const cvFiles = [
  { label: "CV · English", file: cvEnglish, download: "CV-Bimo-Ghanis-EN.pdf" },
  { label: "CV · Indonesia", file: cvIndonesian, download: "CV-Bimo-Ghanis-ID.pdf" },
];
