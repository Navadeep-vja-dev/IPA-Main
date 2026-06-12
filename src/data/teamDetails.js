import mohammedImg from '../assets/team/mohammed.png'
import shadyImg from '../assets/team/shady.jpg'
import ratheeImg from '../assets/team/rathee.png'
import venuImg from '../assets/team/venu.jpg'

export const teamDetails = {
  'sheikh-mohammed-al-aidroos': {
    name: 'Mohammed Al Aidroos',
    role: 'Founding Partner, Strategic Advisor',
    slug: 'sheikh-mohammed-al-aidroos',
    image: mohammedImg,
    quote:
      "True institutional excellence is not just about policy; it's about building the human and strategic architecture that sustains generations.",
    years: '20+',
    background: [
      'Mohammed Al Aidroos is a distinguished strategic advisor with over two decades of experience spanning government, sovereign institutions, and private sector across 500+ organizations globally.',
      'He has been at the forefront of national visioning and institutional reform, providing confidential counsel to high‑level leadership and bridging public policy objectives with private sector execution.',
      'His work has directly influenced large‑scale infrastructure projects, sovereign wealth investment strategies across the GCC region, and transformation mandates for emerging ventures and established enterprises alike.',
    ],
    expertise: [
      { title: 'Sovereign Strategy', desc: 'Visioning and framework development for national entities and sovereign funds.' },
      { title: 'Economic Policy', desc: 'Macroeconomic stability, fiscal policy, and international trade relations.' },
      { title: 'Governance & Reform', desc: 'Designing modern governance structures and reform programs.' },
      { title: 'Public–Private Partnership', desc: 'Structuring complex collaborations between government bodies and private investors.' },
    ],
    achievements: [
      'Led strategic restructuring of three major regional sovereign wealth entities.',
      'Facilitated $15bn+ in public–private investment partnerships over the last decade.',
      'Recognized for “Exceptional Service to Institutional Development” by regional councils.',
    ],
    contact: {
      email: 'm.aidroos@ipa-advisory.com',
      location: 'Abu Dhabi, UAE | International',
      linkedin: '#',
    },
    industry: ['Government', 'Sovereign Wealth', 'Energy & Infrastructure', 'Global Trade', 'Technology Reform'],
  },
  'shady-elborno': {
    name: 'Shady Elborno',
    role: 'Founding Partner, Economic Advisory',
    slug: 'shady-elborno',
    image: shadyImg,
    quote:
      'Data-driven macro strategy that balances fiscal sustainability with growth, resilience, and opportunity.',
    years: '24+',
    background: [
      'Economist and policy advisor with 24+ years across government and financial services, specializing in fiscal policy, macroeconomic strategy, and evidence-based decision-making.',
      'Advisor to the UAE Ministry of Finance and former advisor at the Abu Dhabi Executive Office, developing analytical frameworks, indicators, and socio-economic assessments.',
      'Founding partner of Noble Petroleum (est. 2025), supporting trade corridors across the Middle East, Europe, South East Asia, and wider Asia.',
    ],
    expertise: [
      { title: 'Fiscal Policy', desc: 'Expenditure management, impact assessment, and fiscal sustainability.' },
      { title: 'Macroeconomic Strategy', desc: 'Scenario-based analysis and economic research.' },
      { title: 'Energy & Commodities', desc: 'Trade corridor development and sector strategy.' },
      { title: 'Data & AI for Policy', desc: 'Applying analytics and AI to public finance and economic planning.' },
    ],
    achievements: [
      'Built macroeconomic indicator frameworks for federal fiscal policy.',
      'Led impact assessments informing multi-year budget decisions.',
      'Pioneered AI-led analytical models for fiscal strategy.',
    ],
    contact: {
      email: 's.elborno@ipa-advisory.com',
      location: 'Abu Dhabi, UAE | International',
      linkedin: '#',
    },
    industry: ['Fiscal Policy', 'Energy & Commodities', 'AI & Data', 'Public Finance'],
  },
  'capt-g-s-rathee': {
    name: 'Capt. G.S. Rathee',
    role: 'Founding Partner, Global Partnerships',
    slug: 'capt-g-s-rathee',
    image: ratheeImg,
    quote:
      'Partnerships succeed when policy, innovation, and governance move in lockstep.',
    years: '20+',
    background: [
      'Global Partnerships Architect with 20+ years in policy, governance, innovation, sustainable development, and international relations.',
      'Advises senior leadership on policy formulation, regulatory reform, and institutional transformation aligned with SDGs and global best practices.',
      'Former national-level regulator in civil aviation; led cross-border partnerships and high-level dialogues in 30+ countries.',
    ],
    expertise: [
      { title: 'Global Partnerships', desc: 'Cross-border collaboration frameworks and alliance development.' },
      { title: 'Policy & Governance', desc: 'Regulatory reform and institutional transformation.' },
      { title: 'FDI & Market Entry', desc: 'Investor facilitation, PPP structuring, and market entry strategy.' },
      { title: 'Innovation & Sustainability', desc: 'Innovation-led development pathways and SDG alignment.' },
    ],
    achievements: [
      'Led multi-country partnership programs across 30+ markets.',
      'Designed governance models for national aviation oversight.',
      'Structured PPPs and FDI strategies in priority sectors.',
    ],
    contact: {
      email: 'g.rathee@ipa-advisory.com',
      location: 'Global | HQ UAE',
      linkedin: '#',
    },
    industry: ['Aviation', 'Infrastructure', 'FDI', 'Innovation', 'Sustainability'],
  },
  venu: {
    name: 'Venu',
    role: 'Founding Partner, Financial Advisory',
    slug: 'venu',
    image: venuImg,
    quote:
      'Financial resilience comes from disciplined structure, transparent governance, and decisive execution.',
    years: '15+',
    background: [
      'Finance and advisory professional with 15+ years across multinational corporations in Singapore, Germany, Malaysia, Indonesia, and Australia.',
      'Former CFO and Finance Director in India’s public sector, combining multinational and large-scale public finance expertise.',
      'Supports clients with financial strategy, compliance, fund mobilisation, and cross-border operations.',
    ],
    expertise: [
      { title: 'Financial Strategy', desc: 'Capital structuring, cash-flow optimisation, and risk controls.' },
      { title: 'Cross-Border Finance', desc: 'Multi-jurisdictional financial operations and compliance.' },
      { title: 'Public Sector Finance', desc: 'Budgeting, reporting, and accountability frameworks.' },
      { title: 'M&A / Transactions', desc: 'Deal support, valuations, and integration governance.' },
    ],
    achievements: [
      'Steered large-scale public budgets with strengthened governance controls.',
      'Led cross-border financial integration for multinational divisions.',
      'Delivered fund mobilisation strategies across APAC and Europe.',
    ],
    contact: {
      email: 'venu@ipa-advisory.com',
      location: 'Singapore | UAE | Global',
      linkedin: '#',
    },
    industry: ['Public Finance', 'Cross-Border', 'Financial Services', 'Compliance'],
  },
}

export const getPersonBySlug = (slug) => teamDetails[slug]
