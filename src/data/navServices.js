export const navMenuServices = [
  {
    id: 1,
    title: 'Strategic, Board-Level & Government Advisory',
    description: 'Trusted counsel for governments, institutions & leaders.',
    image: '/why-ipa/pillar-strategic.jpg',
    slug: 'strategic-advisory',
  },
  {
    id: 2,
    title: 'Management Consulting & Business Advisory',
    description: 'Business transformation, performance & sustainable growth.',
    image: '/why-ipa/pillar-family.png',
    slug: 'management-consulting',
  },
  {
    id: 3,
    title: 'Financial Advisory & Corporate Finance',
    description: 'Strategic financial insight for value, structure & growth.',
    image: '/why-ipa/pillar-financial.jpg',
    slug: 'financial-advisory',
  },
  {
    id: 4,
    title: 'Family Office, UHNW & Private Advisory',
    description: 'Legacy planning & private institutional structures.',
    image: '/why-ipa/service-4-family.jpg',
    slug: 'family-office',
  },
  {
    id: 5,
    title: 'Corporate Governance, Ethics & Compliance',
    description: 'Governance, integrity and institutional accountability.',
    image: '/why-ipa/pillar-government.jpg',
    slug: 'governance-compliance',
  },
  {
    id: 6,
    title: 'Investment, Economic & Development Advisory',
    description: 'Strategic investment, sector growth & national development.',
    image: '/why-ipa/pillar-infrastructure.jpg',
    slug: 'investment-development',
  },
  {
    id: 7,
    title: 'Technology, Digital & Innovation Advisory',
    description: 'Digital transformation & future-ready institutions.',
    image: '/why-ipa/pillar-tech.jpg',
    slug: 'tech-innovation',
  },
  {
    id: 8,
    title: 'Crisis, Reputation & Special Situations',
    description: 'High-stakes, sensitive and time-critical mandates.',
    image: '/why-ipa/pillar-risk.jpg',
    slug: 'crisis-advisory',
  },
  {
    id: 9,
    title: 'International & Cross-Border Advisory',
    description: 'Global expansion & international partnerships.',
    image: '/why-ipa/pillar-crossborder.jpg',
    slug: 'cross-border',
  },
  {
    id: 10,
    title: 'Research, Thought Leadership & Knowledge',
    description: 'Insight-driven research for strategy & policy.',
    image: '/why-ipa/pillar-impact.jpg',
    slug: 'research-advisory',
  },
]

export const serviceMenuGroups = [
  {
    heading: 'Strategic Services',
    items: [
      { slug: 'strategic-advisory', label: 'Strategic Advisory' },
      { slug: 'governance-compliance', label: 'Governance Advisory' },
      { slug: 'investment-development', label: 'Economic Advisory' },
      { slug: 'crisis-advisory', label: 'Risk Advisory' },
    ],
  },
  {
    heading: 'Specialized Services',
    items: [
      { slug: 'tech-innovation', label: 'Technology Advisory' },
      { slug: 'cross-border', label: 'International Advisory' },
      { slug: 'research-advisory', label: 'Research & Insights' },
      { slug: 'family-office', label: 'Family Office Advisory' },
    ],
  },
]

export const mobileAccordionSlugs = [
  'strategic-advisory',
  'investment-development',
  'tech-innovation',
  'research-advisory',
]

export const advisoryProcessSteps = [
  { step: '01', title: 'Assess', description: 'Diagnose challenges and opportunities' },
  { step: '02', title: 'Strategize', description: 'Design evidence-based solutions' },
  { step: '03', title: 'Implement', description: 'Execute with institutional rigor' },
  { step: '04', title: 'Optimize', description: 'Measure impact and refine outcomes' },
]

export function buildMobileAccordionItems(services) {
  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]))
  const labels = Object.fromEntries(
    serviceMenuGroups.flatMap((g) => g.items.map((i) => [i.slug, i.label]))
  )

  return mobileAccordionSlugs.map((slug) => ({
    slug,
    label: labels[slug] ?? bySlug[slug]?.title,
    description: bySlug[slug]?.description,
  }))
}

export function buildMegaMenuItems(services) {
  const bySlug = Object.fromEntries(services.map((s) => [s.slug, s]))

  return serviceMenuGroups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      ...bySlug[item.slug],
      title: item.label,
    })),
  }))
}
