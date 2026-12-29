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
// Friendly, deterministic replies when the AI provider is not available.
const smallTalk = [
  { words: /^(hi|hey|hello|hii+|heyy+|good morning|good evening|good afternoon|namaste|salaam|assalamu alaikum|ഹായ്|ഹലോ|നമസ്കാരം)[!?.\s]*$/iu, answer: "Hey there! 👋 I'm CJ7, Irfan's AI assistant. Ask away — skills, projects, a résumé, or a marketing joke. No appointment needed!" },
  { words: /^(how are you|how's it going|how are things|what's up|whats up|sup|sughamano|സുഖമാണോ)[!?.\s]*$/iu, answer: "Doing great! No meetings, no coffee breaks, just here to help you get to know Irfan. 😄 What are you curious about?" },
  { words: /^(thanks|thank you|thx|thank u|cheers|നന്ദി)( so much)?[!?.\s]*$/iu, answer: "Anytime! Glad I could help. If you've got another question, I'm all ears — digitally speaking." },
  { words: /^(bye|goodbye|see you|see ya|good night)[!?.\s]*$/iu, answer: "See you around! 👋 Hope your next click is a good one." },
  { words: /^(who are you|what are you|are you a bot|are you real|what can you do|what's your name|whats your name)[!?.\s]*$/iu, answer: "I'm CJ7, Irfan's AI assistant! I can tell you about his marketing skills, work, projects and how to get in touch. I'm a bot, not Irfan himself." },
  { words: /^(tell me a joke|make me laugh|say a joke|joke|seo joke|marketing joke|tell me an? (seo|marketing) joke|ഒരു തമാശ പറയൂ)[!?.\s]*$/iu, answer: "Why did the SEO specialist cross the road? To get to the first page. 😄" }
];
const friendlyIntros = [
  "Coming right up! ", "Of course! ", "", "", "", "Absolutely! ", 
  "Ah, SEO — the patient person's game. ", "Let's talk websites! ", 
  "Creativity meets strategy here. ", "", "Here's his digital toolbox. ", 
  "Here's a quick career rundown. ", "The portfolio has plenty to explore! ", 
  "Happy to introduce him! "
];
// Catch short, direct insults only; profanity within real portfolio questions stays with the AI.
export function playfulComeback(question) {
  const text = question.trim().toLowerCase().replace(/[!?.,;:]+$/g, '').trim().replace(/\s+/g, ' ');
  if (/^(?:fuck|f\*+k|f+u+c+k+)$/.test(text)) return {answer:"Fuck? Bro, at least say hello before starting a boss fight. 😂 I'm CJ7. Ask me something about Irfan!", links:[]};
  if (/^(?:fuck (?:you|u|off)(?:[, ]+mother\s*fucker)?|mother\s*fucker|shut (?:the fuck )?up|you(?: are|'re)? (?:stupid|an idiot|a dumb bot))$/.test(text)) return {answer:"Big talk for someone arguing with a floating robot. 😂 My motherboard is offended! Now, got a real question about Irfan?", links:[]};
  return null;
}

export function faq(question) {
  const comeback = playfulComeback(question);
  if (comeback) return comeback;
  const casual = smallTalk.find(t => t.words.test(question.trim()));
  if (casual) return { answer: casual.answer, links: [] };
  if (/what[’']?s irfan good at|best work/i.test(question)) {
    const match = /best work/i.test(question) ? topics[12] : topics[13];
    return { answer: "Happy to show you! " + match.answer, links: match.links.map(k => links[k]) };
  }
  const index = topics.findIndex(t => t.words.test(question));
  if (index >= 0) {
    const match = topics[index];
    return { answer: friendlyIntros[index] + match.answer, links: match.links.map(k => links[k]) };
  }
  return { answer: "Hmm, that's a little outside my marketing department. 😅 I can help with Irfan's skills, experience, projects and contact details. For anything else, Irfan himself is your best bet.", links: [links.contact] };
}
export const knowledge = topics.map(t => t.answer).join("\n");
