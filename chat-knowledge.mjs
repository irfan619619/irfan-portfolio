// Public, portfolio-grounded information only. Keep in sync with portfolio pages.
export const topics = [
  { words: /\b(resume|cv|curriculum vitae)\b|résumé/i, answer: "You can download Irfan's current portfolio résumé here.", links: ["resume"] },
  { words: /\b(contact|email|phone|whatsapp|linkedin|reach|interview|hire|meeting)\b/i, answer: "You can contact Irfan through his portfolio contact section or LinkedIn. For job openings, interviews and freelance enquiries, please confirm availability and terms directly with him.", links: ["contact", "linkedin"] },
  { words: /\b(salary|price|pricing|rate|cost|visa|notice period|start date|salary expectation)\b/i, answer: "The public portfolio does not list confirmed salary expectations, rates, visa status or start dates. Please discuss those details directly with Irfan.", links: ["contact"] },
  { words: /\b(available|availability|relocate|relocation|gcc|dubai|uae|job|freelance|remote)\b/i, answer: "Irfan's portfolio states that he is open to digital marketing roles and freelance collaborations in India and across the GCC. Contact him to confirm current availability.", links: ["contact", "resume"] },
  { words: /\b(result|results|case stud(?:y|ies)|campaign performance|metrics|conversions|sales|leads|cpl|roas)\b/i, answer: "His portfolio includes three anonymized Meta Ads snapshots: 232 messaging conversations at ₹26.68 per result, 143 at ₹56.86, and 29 at ₹157.37. These are historical reporting snapshots, not confirmed sales, unique leads or qualified enquiries.", links: ["projects"] },
  { words: /\b(meta|facebook ads|instagram ads|paid social|advertising|campaigns)\b/i, answer: "Irfan has hands-on experience planning, monitoring and optimizing Meta Ads campaigns, tracking budgets, audience targeting, lead generation and preparing performance reports. His projects span healthcare, fitness, real estate, beauty and the arts.", links: ["projects"] },
  { words: /\b(seo|search engine|rank math|indexing|keywords|local seo|google business profile|gbp|backlinks)\b/i, answer: "Irfan works on keyword research, on-page SEO, link building, blog publishing, local SEO and Google Business Profile optimization. He uses tools such as Google Search Console, Rank Math, Semrush and Ahrefs. He does not guarantee rankings.", links: ["seo", "projects"] },
  { words: /\b(vaganza|astro|tailwind|cloudflare|coding|coded|wordpress|woocommerce|website|web development)\b/i, answer: "His portfolio features six agency WordPress website projects and a custom travel website, Vaganza Vacations, using Astro, Tailwind CSS, GitHub and Cloudflare Pages. It also documents WordPress and WooCommerce content management and SEO implementation.", links: ["projects"] },
  { words: /\b(social media|canva|content|poster|creative|reels)\b/i, answer: "Irfan has experience in social media management, content publishing, promotional creatives and Canva design. His portfolio features work across healthcare, automotive and interior design, as well as travel marketing.", links: ["projects"] },
  { words: /\b(education|degree|college|bca|university|qualification|language|languages)\b/i, answer: "He completed a Bachelor of Computer Applications (BCA) at Calicut University in 2024. His portfolio lists English and Malayalam.", links: ["experience", "resume"] },
  { words: /\b(tools|software|analytics|ga4|semrush|ahrefs|platforms)\b/i, answer: "His listed tools include Google Analytics, Google Search Console, Semrush, Ahrefs, Meta Business Suite, Google Business Profile, WordPress, WooCommerce, Canva and AI tools such as ChatGPT and Claude.", links: ["experience"] },
  { words: /\b(experience|work history|oriel|euro studys|eurostudys|inmakes|internship|employer)\b/i, answer: "His portfolio records digital marketing training at Inmakes Infotech (Nov 2025–Jan 2026), agency work at Oriel Technology (Feb–Nov 2026), and remote travel marketing experience at Euro Studys Travel & Transport beginning Nov 2026. It describes SEO, paid social, content and website responsibilities. Confirm current employment directly.", links: ["experience", "resume"] },
  { words: /\b(project|projects|portfolio|clients|case studies)\b/i, answer: "His portfolio lists one custom-coded travel website project, six WordPress website projects, eight Meta Ads client accounts and four social media client accounts. The Projects page contains their details and selected campaign snapshots.", links: ["projects"] },
  { words: /\b(who|about|irfan|skills|services|tell me|introduce|digital marketer)\b/i, answer: "Muhammed Irfan T is a digital marketer based in Mahe, India, with hands-on work in SEO, Meta Ads, Google Business Profile, social media, website development and performance reporting. He is a BCA graduate.", links: ["experience", "projects"] }
];
export const links = {
  resume: { label: "Download résumé", href: "/resume.pdf" },
  projects: { label: "View projects", href: "/projects" },
  contact: { label: "Contact Irfan", href: "/#contact" },
  experience: { label: "View experience", href: "/#experience" },
  seo: { label: "SEO services", href: "/seo-services-mahe" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammed-irfan-t-b0ba302bb/" }
};
export function faq(question) {
  const match = topics.find(t => t.words.test(question));
  if (match) return { answer: match.answer, links: match.links.map(k => links[k]) };
  if (/^(hi|hey|hello|good morning|good evening)[!. ]*$/i.test(question.trim())) return {answer: "Hello! Ask me about Irfan's experience, skills, projects, résumé or how to contact him.", links: []};
  return {answer: "I can help with questions about Irfan's public portfolio, including SEO, Meta Ads, projects, experience and contact details. For anything not listed, please contact him directly.", links: [links.contact]};
}
export const knowledge = topics.map(t => t.answer).join("\n");
