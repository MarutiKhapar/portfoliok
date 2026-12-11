const link = (path, label) => `<a href="${path}" target="_blank">${label}</a>`;
const work = link('/#work', 'Explore selected work');
const contact = link('/#contact', 'Contact Maruti');

// Summarise published pages only; do not infer private or current facts.
const answers = [
  [/\b(contact|email|phone|call|whatsapp|reach|booking)\b/, `Email Maruti at makhapare@gmail.com, or use the Book a Call form to request a conversation. ${contact}`],
  [/\b(resume|cv|education|degree|college|salary|age)\b/, `The published pages do not provide a verified answer to that question. Please ask Maruti directly. ${contact}`],
  [/\b(olraa|ecommerce|catalogue|catalog|indexing)\b/, `The OLRAA case study covers ecommerce SEO, catalogue structure, international targeting and product discovery. Its performance figures are reported, not independently audited. ${link('/work/ecommerce', 'Read the OLRAA case study')}`],
  [/\b(hotel|hotels|hospitality|eden|ember|padival|ota)\b/, `The hospitality case study covers Hotel Eden, Ember Castle and The Padival Grand, including local discovery, website content, OTA distribution and social campaigns. ${link('/work/hospitality', 'Read the hospitality case study')}`],
  [/\b(gold|jewellery|jewelry|retail|showroom)\b/, `The jewellery case study covers MG Jewellers and Swayambhu Gold: festive advertising, campaign videos and village outreach connected with showroom visits. ${link('/work/b2c/goldandretail', 'Read the jewellery case study')}`],
  [/\b(result|results|roas|revenue|metric|metrics)\b/, `The site labels its headline performance figures as reported. They are not independently audited and should be read with each project's scope and evidence. ${work}`],
  [/\b(experience|career|role|roles|job|current|employment|company|companies)\b/, `The experience section lists work with Techno Mind IT Solutions, Deluxe Printing in Dubai and Shri Mahaganapati Jewellers. It does not establish a current employer or employment dates. ${link('/#experience', 'Read the experience section')}`],
  [/\b(project|projects|work|case|cases|example|examples)\b/, `Published case studies cover ecommerce SEO for OLRAA, hotel digital marketing and jewellery retail campaigns. ${work}`],
  [/\b(skill|skills|expertise|seo|marketing|growth|service|services|strategy|analytics|ppc|geo|ai)\b/, `Maruti's published work covers technical SEO, keyword and content strategy, paid acquisition, GA4 and GTM measurement, and conversion journeys. ${link('/#services', 'Explore the capabilities section')}`],
  [/\b(about|who|intro|introduction|maruti|khapare|profile)\b/, `Maruti Khapare is an SEO consultant and growth marketer. His work connects search, paid media and analytics with how people discover a business and decide to enquire or buy. ${link('/#about', 'Read about Maruti')}`],
];

export function getResponse(question) {
  const query = String(question).toLowerCase().slice(0, 2000);
  return answers.find(([terms]) => terms.test(query))?.[1] ||
    `I can answer questions about the work and capabilities described on this website. I don’t have verified information for that question. ${work} ${contact}`;
}
