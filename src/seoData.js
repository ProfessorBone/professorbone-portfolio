// Update BASE_URL to match the live domain before deploying.
export const BASE_URL = 'https://www.professorbone.com'
export const DEFAULT_OG_IMAGE = `${BASE_URL}/professor-bone-logo.jpg`

const PERSON_REF = { '@id': `${BASE_URL}/#person` }

const PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': `${BASE_URL}/#person`,
  name: 'Clarence Downs',
  alternateName: 'Professor Bone',
  description: 'Applied AI development, operational leadership, education and independent research.',
  url: BASE_URL,
  image: `${BASE_URL}/professor-bone-logo.jpg`,
  sameAs: [
    'https://github.com/ProfessorBone',
    'https://www.linkedin.com/in/clarencedowns/',
  ],
}

export const SEO_ROUTES = {
  home: {
    title: 'Professor Bone — Applied AI, Logistics & Education',
    description:
      'Clarence “Faheem” Downs connects applied AI, human-agent orchestration, logistics leadership and education. A personal portfolio of experience, projects and independent research.',
    canonical: '/',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${BASE_URL}/#website`,
          name: 'Professor Bone',
          url: BASE_URL,
          author: PERSON_REF,
        },
        PERSON_SCHEMA,
      ],
    },
  },

  about: {
    title: 'About Clarence Downs — Professor Bone',
    description:
      'Explore Clarence Downs’s background in UPS automation supervision, IT infrastructure, mathematics instruction, commercial transportation, applied AI and independent research.',
    canonical: '/about',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: 'About Clarence Downs',
      url: `${BASE_URL}/about`,
      mainEntity: PERSON_REF,
    },
  },

  projects: {
    title: 'Portfolio — Applied AI, Operations & Research | Professor Bone',
    description:
      'Selected work by Clarence Downs: nafisahdowns.com, UPS automation leadership, AEGIS, Continuum, CRC research and the independent Newark AI initiative.',
    canonical: '/projects',
  },

  research: {
    title: 'Current Research — Constitutional Runtime Computation | Professor Bone',
    description:
      'Constitutional Runtime Computation: ongoing research into governed AI agent actions and the creation, maintenance, and extension of a coherent technical corpus.',
    canonical: '/research',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: 'Current Research — Constitutional Runtime Computation',
      url: `${BASE_URL}/research`,
      author: PERSON_REF,
    },
  },

  education: {
    title: 'Education & Credentials — Clarence Downs | Professor Bone',
    description:
      'Completed Associate in Science in Networking Systems Technology; B.S. Information Technology Paused. Completed Agentic AI Certificate Program and continued professional study.',
    canonical: '/education',
  },

  contact: {
    title: "Let’s Talk — Applied AI, Education & Research | Professor Bone",
    description:
      'Discuss applied AI, tutoring, workflow engineering, logistics and supply chain AI, technology adoption, human-agent orchestration and independent research with Clarence Downs.',
    canonical: '/contact',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: "Let's Talk",
      url: `${BASE_URL}/contact`,
    },
  },

  continuum: {
    title: 'CONTINUUM — Governed Multi-Agent AI Control System | Professor Bone',
    description:
      'Continuum is independent technical work by Clarence Downs exploring multi-agent orchestration, persistent knowledge, observability, authorization and controlled execution.',
    canonical: '/continuum',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'CONTINUUM',
      description:
        'A developing multi-agent architecture exploring persistent knowledge, authorization, observability and governed execution.',
      author: PERSON_REF,
      url: `${BASE_URL}/continuum`,
      applicationCategory: 'Artificial Intelligence',
    },
  },

  freightmind: {
    title: 'FREIGHTMIND — Multi-Agent Field Operations System | Professor Bone',
    description:
      'FreightMind explores agent coordination for logistics field support, informed by commercial transportation experience. A developing technical project with human review requirements.',
    canonical: '/freightmind',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'FREIGHTMIND',
      description:
        'A developing logistics field-operations architecture exploring agent coordination and human review.',
      author: PERSON_REF,
      url: `${BASE_URL}/freightmind`,
      applicationCategory: 'Artificial Intelligence',
    },
  },

  // ── Research paper sub-routes (/research/[id]) ──────────────────────────
  // Each paper is individually addressable and indexable.
  // Keys use slash notation matching the URL sub-path.

  'research/agent-state': {
    title: 'Agent State Framework — Professor Bone Lab · Independent Research',
    description:
      'A preserved independent working paper discussing a state model for autonomous AI agents: belief states, goal hierarchies, action affordances, and operational mode transitions in governed multi-agent systems.',
    canonical: '/research/agent-state',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      name: 'Agent State in Agentic AI Systems',
      author: PERSON_REF,
      url: `${BASE_URL}/research/agent-state`,
      publisher: 'Professor Bone Lab',
    },
  },

  'research/orchestrator': {
    title: 'Orchestrator Epistemic Capture — Professor Bone Lab · Independent Research',
    description:
      'Examines the failure mode where an orchestrating agent\'s belief state becomes the primary constraint on downstream behavior, introducing systematic bias into multi-agent pipelines.',
    canonical: '/research/orchestrator',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      name: 'Orchestrator Epistemic Capture',
      author: PERSON_REF,
      url: `${BASE_URL}/research/orchestrator`,
      publisher: 'Professor Bone Lab',
    },
  },

  'research/cognitive': {
    title: 'Cognitive Horizon — Professor Bone Lab · Independent Research',
    description:
      'A preserved independent working paper on the temporal and contextual limits of AI agent reasoning: where knowledge degrades, where attention saturates, and how systems should behave at the edge of their cognitive horizon.',
    canonical: '/research/cognitive',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      name: 'Cognitive Horizon',
      author: PERSON_REF,
      url: `${BASE_URL}/research/cognitive`,
      publisher: 'Professor Bone Lab',
    },
  },

  'research/epistemic': {
    title: 'Epistemic Governance: Deep Research — Professor Bone Lab · Independent Research',
    description:
      'How epistemic governance principles embed into multi-agent AI architectures: maintaining accurate, bounded, and auditable belief states under uncertainty.',
    canonical: '/research/epistemic',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ScholarlyArticle',
      name: 'Epistemic Governance: Deep Research',
      author: PERSON_REF,
      url: `${BASE_URL}/research/epistemic`,
      publisher: 'Professor Bone Lab',
    },
  },

  'research/ggib-1': {
    title: 'GGIB-M Part 1: Metacognition Evaluation Design Space — Professor Bone Lab',
    description:
      'Critical analysis of the metacognition evaluation design space for AI systems. Part 1 of the six-part Governed General Intelligence Benchmark specification.',
    canonical: '/research/ggib-1',
  },

  'research/ggib-2': {
    title: 'GGIB-M Part 2: Metacognition Task Family Design — Professor Bone Lab',
    description:
      'Task family design for the Governed General Intelligence Benchmark metacognition track. Part 2 of the GGIB-M specification.',
    canonical: '/research/ggib-2',
  },

  'research/ggib-3': {
    title: 'GGIB-M Part 3: Formal Scoring Framework — Professor Bone Lab',
    description:
      'Formal scoring methodology for the Governed General Intelligence Benchmark. Part 3 of the six-part GGIB-M specification.',
    canonical: '/research/ggib-3',
  },

  'research/ggib-4': {
    title: 'GGIB-M Part 4: Human Baseline Design — Professor Bone Lab',
    description:
      'Human baseline design and calibration for the GGIB-M benchmark. Part 4 of the six-part Governed General Intelligence Benchmark specification.',
    canonical: '/research/ggib-4',
  },

  'research/ggib-5': {
    title: 'GGIB-M Part 5: Contamination Resistance and Gaming Defenses — Professor Bone Lab',
    description:
      'Contamination resistance strategies and gaming defense mechanisms for the GGIB-M benchmark. Part 5 of the six-part specification.',
    canonical: '/research/ggib-5',
  },

  'research/ggib-6': {
    title: 'GGIB-M Part 6: Kaggle-Ready Deliverables — Professor Bone Lab',
    description:
      'Kaggle submission deliverables and packaging specification for the GGIB-M benchmark. Part 6 of the six-part Governed General Intelligence Benchmark.',
    canonical: '/research/ggib-6',
  },
}
