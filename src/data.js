// Edit your details here. Empty links are hidden automatically.
export const me = {
  name: 'Soham',
  handle: 'CodeCipher324',
  role: 'Security Researcher & Tool Builder',
  headline: 'I look for what code gives away.',
  intro:
    'I’m Soham, a security researcher focused on access control bugs, now learning source code analysis and building CodeGhost.',
  availability: 'Open to authorised engagements & AppSec internships',
  email: '',
  github: '',
  linkedin: '',
  platforms: ['Bugcrowd', 'HackerOne', 'Intigriti', 'Inspectiv', 'Com Olho'],
  metrics: [
    { value: '100+', label: 'Reports submitted' },
    { value: '4+', label: 'Bugcrowd Hall of Fame' },
    { value: '5', label: 'Bounty platforms' },
    { value: 'MSc', label: 'Cybersecurity, MIT ACSC' }
  ],
  skills: [
    'Broken access control',
    'IDOR',
    'JWT and session security',
    'Business logic flaws',
    'Source code analysis (learning)'
  ],
  facts: [
    'MSc Cybersecurity student (first year), MIT ACSC, Pune',
    'BSc in Cyber & Digital Science',
    'Bug bounty hunter on Bugcrowd, HackerOne, Intigriti, Inspectiv and Com Olho',
    '100+ reports submitted, 4+ Bugcrowd Hall of Fame recognitions',
    'EC-Council Malware Analysis Fundamentals; working toward CEH'
  ],
  credentials: [
    {
      period: 'Current',
      title: 'MSc Cybersecurity (First Year)',
      org: 'MIT ACSC, Pune',
      detail: 'Deepening application security, secure code review, and offensive testing methodology.'
    },
    {
      period: 'Completed',
      title: 'BSc in Cyber & Digital Science',
      org: 'Undergraduate Foundation',
      detail: 'Core grounding in networking, operating systems, digital forensics, and web security.'
    },
    {
      period: 'Certification',
      title: 'Malware Analysis Fundamentals',
      org: 'EC-Council',
      detail: 'Static and behavioral triage principles; currently working toward CEH.'
    }
  ]
};

export const focusAreas = [
  {
    id: 'bac',
    num: '01',
    title: 'Broken access control',
    tag: 'Privilege Boundaries',
    description:
      'Checking whether users can reach actions or data their role should not allow.',
    accent: '#ffb547',
    ringIndex: 0
  },
  {
    id: 'idor',
    num: '02',
    title: 'IDOR',
    tag: 'Object Authorisation',
    description:
      'Testing whether changing an identifier exposes another user’s records.',
    accent: '#47d7ff',
    ringIndex: 1
  },
  {
    id: 'jwt',
    num: '03',
    title: 'JWT and sessions',
    tag: 'Token Lifecycle',
    description:
      'Reviewing how tokens are signed, expired and revoked.',
    accent: '#a78bfa',
    ringIndex: 2
  },
  {
    id: 'logic',
    num: '04',
    title: 'Business logic',
    tag: 'Workflow Abuse',
    description:
      'Finding ways a normal feature can be misused, such as skipping a step.',
    accent: '#ffb547',
    ringIndex: 3
  }
];

export const codeghost = {
  name: 'CodeGhost',
  status: 'In development',
  language: 'Python',
  summary:
    'A Python tool for automating security audits of source code repositories.',
  triageNote:
    'A flagged line is a lead, not a confirmed vulnerability. Each one needs manual review.',
  checks: [
    {
      num: '01',
      title: 'Secret scanning',
      token: 'API_KEY',
      description: 'Looks for keys, tokens and passwords committed to a repository.'
    },
    {
      num: '02',
      title: 'Endpoint extraction',
      token: '/api/admin',
      description: 'Lists the routes and URLs found in the code.'
    },
    {
      num: '03',
      title: 'Dangerous functions',
      token: 'eval( / exec(',
      description: 'Flags calls that need a closer manual review.'
    },
    {
      num: '04',
      title: 'Dependency audit',
      token: 'requirements',
      description: 'Checks third-party packages for known risks.'
    },
    {
      num: '05',
      title: 'Sensitive files',
      token: '.env / id_rsa',
      description: 'Finds files that should not be in a repository.'
    },
    {
      num: '06',
      title: 'Reports',
      token: 'HTML / JSON',
      description: 'Exports results as HTML and JSON.'
    }
  ],
  workflow: [
    { step: '01', title: 'Point to source', detail: 'Point it at a repository.' },
    { step: '02', title: 'Walk & scan', detail: 'It walks the files and runs each check.' },
    { step: '03', title: 'Aggregate leads', detail: 'It collects the findings.' },
    { step: '04', title: 'Export report', detail: 'It writes an HTML or JSON report.' }
  ]
};

export const engagementSteps = [
  { step: '01', title: 'Written authorisation', detail: 'You give written authorisation.' },
  { step: '02', title: 'Shared scope', detail: 'We agree the scope, dates and methods.' },
  { step: '03', title: 'Targeted testing', detail: 'I test only what is in scope.' },
  { step: '04', title: 'Private remediation', detail: 'You get the findings privately, with steps to fix them.' }
];

export const testingRuleGroups = [
  {
    num: '01',
    heading: 'Authorisation & Scope',
    rules: [
      'I test only with written authorisation from someone entitled to give it.',
      'We agree the scope, dates and allowed methods before I start.',
      'Anything outside the scope is not touched.'
    ]
  },
  {
    num: '02',
    heading: 'Safe Testing Boundaries',
    rules: [
      'No denial-of-service or destructive testing unless explicitly agreed.'
    ]
  },
  {
    num: '03',
    heading: 'Confidentiality & Disclosure',
    rules: [
      'I access only the data needed to prove an issue, and keep it confidential.',
      'Findings go privately to the owner. I publish only with permission.'
    ]
  }
];
