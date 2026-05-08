export type MomentumStatus = "Emerging" | "Exploring" | "Scaling" | "Institutionalizing";

export type Signal = {
  title: string;
  evidence: string;
  implication: string;
};

export type Stakeholder = {
  role: string;
  priorities: string;
  concerns: string;
  approach: string;
};

export type OutreachStrategy = {
  angle: string;
  opener: string;
  value: string;
  meeting: string;
};

export type UniversityBriefing = {
  name: string;
  status: MomentumStatus;
  score: number;
  summary: string;
  signals: Signal[];
  whyNow: string;
  outreach: OutreachStrategy;
  stakeholders: Stakeholder[];
  risks: string[];
  actions: string[];
  hook: string;
};

const commonStakeholders: Stakeholder[] = [
  {
    role: "CIO",
    priorities: "Secure AI enablement, platform consolidation, identity controls, IT service modernization.",
    concerns: "Data exposure, unmanaged tools, budget pressure, integration burden.",
    approach: "Lead with governance, deployment control, and measurable adoption paths across academic and administrative units."
  },
  {
    role: "Provost",
    priorities: "Academic quality, faculty enablement, student outcomes, institution-wide policy coherence.",
    concerns: "Faculty trust, uneven classroom practices, academic integrity, change fatigue.",
    approach: "Frame AI as a faculty and student success platform, not an automation mandate."
  },
  {
    role: "Dean of Research",
    priorities: "Research acceleration, grant competitiveness, secure collaboration, graduate productivity.",
    concerns: "IP protection, reproducibility, sensitive research data, fragmented usage.",
    approach: "Position secure AI workspaces for research teams with governance aligned to sponsor requirements."
  },
  {
    role: "Innovation Leader",
    priorities: "Pilots that scale, visible wins, interdisciplinary adoption, stakeholder momentum.",
    concerns: "Pilot fatigue, unclear ownership, lack of executive sponsorship.",
    approach: "Offer a crisp executive workshop that converts experiments into a campus-wide operating model."
  },
  {
    role: "Procurement / IT Governance",
    priorities: "Risk review, accessibility, vendor consolidation, contract clarity, compliance evidence.",
    concerns: "Privacy terms, security attestations, decentralized buying, hidden renewal costs.",
    approach: "Bring procurement-ready artifacts early and map the buying path before a formal evaluation."
  }
];

export const universityBriefings: Record<string, UniversityBriefing> = {
  "university of michigan": {
    name: "University of Michigan",
    status: "Institutionalizing",
    score: 91,
    summary:
      "Michigan shows mature institutional AI momentum with research depth, enterprise IT capacity, and a campus culture capable of moving from experimentation into governed scale.",
    signals: [
      {
        title: "Institution-wide AI governance pressure",
        evidence: "Large academic, research, health, and administrative environments require consistent policy and controls.",
        implication: "A centralized AI platform conversation can unify adoption while reducing unmanaged tool risk."
      },
      {
        title: "Faculty AI research acceleration",
        evidence: "AI-adjacent research activity spans engineering, medicine, social science, mobility, and public policy.",
        implication: "Research leaders may value secure model access that improves productivity without compromising IP."
      },
      {
        title: "Student adoption moving faster than policy",
        evidence: "High student demand for AI-enabled learning support is likely outpacing course-level guidelines.",
        implication: "The Provost has a reason to standardize responsible usage before practices fragment further."
      },
      {
        title: "Operational complexity at enterprise scale",
        evidence: "A large, decentralized institution creates pressure for service desk, advising, HR, and finance efficiency.",
        implication: "Administrative use cases can fund early value while academic governance matures."
      },
      {
        title: "Peer competition among elite publics",
        evidence: "Flagship universities are increasingly expected to show credible AI readiness to students, faculty, and donors.",
        implication: "Position AI enablement as strategic infrastructure, not a departmental productivity tool."
      },
      {
        title: "Healthcare and sensitive-data adjacency",
        evidence: "Medical and research environments raise the bar for privacy, controls, and auditability.",
        implication: "Security-first positioning will resonate better than broad experimentation language."
      }
    ],
    whyNow:
      "Michigan is likely entering the moment where distributed AI experimentation must become institution-grade capability. The urgency is not simply productivity; it is institutional coordination. Students, faculty, researchers, and administrative teams are already moving, but the university needs a trusted operating model that can protect data, preserve academic quality, and still let high-value teams move quickly. The strategic opening is to help leadership turn scattered AI demand into a governed campus capability.",
    outreach: {
      angle: "Secure, governed AI enablement for a complex flagship research university.",
      opener:
        "How is Michigan thinking about the shift from AI guidelines and pilots to a common operating model for faculty, research, and administrative teams?",
      value: "Accelerate research and student support while reducing unmanaged AI usage across decentralized units.",
      meeting: "Request a 30-minute AI operating model discussion with the CIO and Provost staff, anchored on two high-value use cases and governance requirements."
    },
    stakeholders: commonStakeholders,
    risks: [
      "Decentralized decision making across schools and units",
      "Sensitive research and healthcare data constraints",
      "Faculty skepticism around classroom policy",
      "Procurement review depth for enterprise AI",
      "Budget ownership split between academic and administrative teams"
    ],
    actions: [
      "Engage the Provost around institution-wide AI governance and faculty enablement.",
      "Map CIO priorities for secure AI access, identity controls, and vendor consolidation.",
      "Lead with research acceleration plus administrative efficiency as a dual-value case.",
      "Offer an executive workshop to align academic, IT, and governance stakeholders."
    ],
    hook:
      "Michigan appears ready to move from AI experimentation to institutional capability. We can help your teams create a governed AI operating model that advances research, faculty enablement, and student support without increasing unmanaged risk."
  },
  "arizona state university": {
    name: "Arizona State University",
    status: "Scaling",
    score: 88,
    summary:
      "ASU has the profile of a fast-moving digital university where AI adoption can scale through student success, operational innovation, and high-volume learning models.",
    signals: [
      {
        title: "Digital transformation as institutional identity",
        evidence: "ASU consistently positions itself around access, innovation, and scaled learning.",
        implication: "AI can be framed as a natural extension of the university's operating model."
      },
      {
        title: "Student success at scale",
        evidence: "Large enrollment and online learning footprints create demand for personalized support.",
        implication: "AI-enabled advising, tutoring, and administrative response can connect directly to retention outcomes."
      },
      {
        title: "Operational efficiency pressure",
        evidence: "Serving broad learner populations requires efficient student services and responsive support.",
        implication: "Administrative automation can be positioned as capacity expansion rather than headcount reduction."
      },
      {
        title: "Executive appetite for visible innovation",
        evidence: "The institution is likely receptive to partnerships that signal category leadership.",
        implication: "A strategic partner narrative may land better than a narrow software procurement motion."
      },
      {
        title: "Faculty enablement gap",
        evidence: "Scaled AI adoption needs practical tools and norms for instructors across modalities.",
        implication: "Faculty-facing enablement is critical for sustainable adoption."
      },
      {
        title: "Governance needs catching up to adoption",
        evidence: "High innovation velocity can create uneven tooling and policy interpretation.",
        implication: "A governed platform can make speed safer and easier to defend."
      }
    ],
    whyNow:
      "ASU's urgency is tied to scale. The university's strategic promise depends on serving more learners with high-quality, personalized support, and AI is becoming one of the few credible levers that can expand capacity without slowing innovation. The buying conversation should connect AI governance to growth, retention, and digital learning quality, showing how the institution can move quickly while still protecting trust.",
    outreach: {
      angle: "AI as scalable student-success and innovation infrastructure.",
      opener:
        "Where do you see the biggest gap between ASU's AI ambition and the institution-wide operating model needed to scale it responsibly?",
      value: "Improve learner support, faculty productivity, and administrative responsiveness across high-volume environments.",
      meeting: "Propose a strategic session focused on scaled student success, faculty enablement, and governance guardrails."
    },
    stakeholders: commonStakeholders,
    risks: [
      "Pilot fatigue from a high volume of innovation initiatives",
      "Need to prove measurable learner outcomes",
      "Complexity across online, hybrid, and campus-based models",
      "Governance gaps if adoption moves faster than controls",
      "Procurement scrutiny around scale and accessibility"
    ],
    actions: [
      "Lead with student success at scale as the strategic value narrative.",
      "Position OpenAI as a partner for governed institutional innovation.",
      "Identify one administrative service workflow and one faculty enablement use case.",
      "Invite the CIO and innovation leadership into a joint operating model discussion."
    ],
    hook:
      "ASU has the opportunity to make responsible AI a scaled student-success advantage. We can help translate the institution's innovation velocity into governed capabilities that faculty, students, and service teams can actually use."
  },
  "stanford university": {
    name: "Stanford University",
    status: "Institutionalizing",
    score: 94,
    summary:
      "Stanford combines deep AI research leadership with enterprise governance needs, making the opportunity less about awareness and more about trusted institutional deployment.",
    signals: [
      {
        title: "AI research leadership creates internal expectations",
        evidence: "Stanford's research community sets a high bar for AI sophistication and responsible deployment.",
        implication: "Generic AI messaging will underperform; the conversation must be strategic, technical, and credible."
      },
      {
        title: "Governance and reputation sensitivity",
        evidence: "Elite institutions face heightened scrutiny around data, academic integrity, and public trust.",
        implication: "Risk-aware deployment is central to executive sponsorship."
      },
      {
        title: "Research productivity pressure",
        evidence: "Labs, centers, and graduate teams can benefit from secure AI workflows for synthesis and analysis.",
        implication: "Research enablement may be a stronger wedge than broad administrative productivity."
      },
      {
        title: "Peer leadership expectations",
        evidence: "Stanford is expected to define, not follow, best practices in AI adoption.",
        implication: "The strongest message is co-creating a reference model for responsible university AI."
      },
      {
        title: "Decentralized innovation patterns",
        evidence: "Schools, institutes, and labs likely pursue separate AI experiments.",
        implication: "Enterprise value depends on common controls without slowing expert users."
      },
      {
        title: "High-value administrative workflows",
        evidence: "Research administration, advancement, student support, and knowledge work remain AI-ready domains.",
        implication: "Executive buyers may respond to targeted workflow modernization with clear governance."
      }
    ],
    whyNow:
      "Stanford's AI opportunity is entering a leadership-definition phase. The institution already has world-class expertise, but that makes enterprise adoption more complex: internal users expect sophistication, while leadership must protect reputation, research data, and academic trust. The strategic opening is to help Stanford operationalize responsible AI in a way that matches its research credibility and becomes a model for the sector.",
    outreach: {
      angle: "A reference model for responsible AI deployment at an AI-leading university.",
      opener:
        "How is Stanford distinguishing between world-class AI research activity and the governed enterprise capabilities needed for the broader institution?",
      value: "Protect trust and research integrity while giving expert communities secure, high-quality AI infrastructure.",
      meeting: "Suggest an executive roundtable with IT, research leadership, and academic governance around responsible AI at institutional scale."
    },
    stakeholders: commonStakeholders,
    risks: [
      "Sophisticated internal stakeholders may challenge vendor depth",
      "High reputational sensitivity",
      "Data protection requirements across research groups",
      "Decentralized buying by schools and centers",
      "Faculty preference for local or specialized tools"
    ],
    actions: [
      "Avoid generic productivity messaging; lead with responsible institutional deployment.",
      "Prepare a research-grade security and governance conversation for the CIO and research leaders.",
      "Position the relationship as co-designing a best-practice model for higher education.",
      "Use a targeted executive roundtable rather than a standard product demo."
    ],
    hook:
      "Stanford is uniquely positioned to define what responsible institutional AI should look like. We can help bridge the gap between AI research excellence and trusted deployment for faculty, researchers, students, and staff."
  },
  "georgia tech": {
    name: "Georgia Tech",
    status: "Scaling",
    score: 86,
    summary:
      "Georgia Tech has strong technical alignment, applied research momentum, and operational use cases that make governed AI adoption highly plausible now.",
    signals: [
      {
        title: "Technical culture accelerates adoption",
        evidence: "A strong engineering and computing identity creates broad AI fluency across academic units.",
        implication: "Stakeholders may be ready for advanced use cases earlier than many peer institutions."
      },
      {
        title: "Applied research and industry connection",
        evidence: "Research partnerships and applied innovation create demand for secure, scalable AI capabilities.",
        implication: "AI can be positioned around competitiveness, sponsor responsiveness, and workforce relevance."
      },
      {
        title: "Student demand for AI fluency",
        evidence: "Technical students are likely to expect modern AI tools in learning and project workflows.",
        implication: "Faculty enablement and student readiness can be tied to institutional differentiation."
      },
      {
        title: "Operational modernization opportunity",
        evidence: "Large public research universities face persistent administrative service and advising demands.",
        implication: "AI can help modernize service delivery while freeing staff for higher-value work."
      },
      {
        title: "Governance maturity becoming necessary",
        evidence: "Fast adoption across technical communities can create inconsistent policy and tool usage.",
        implication: "Governed access is a way to preserve speed while reducing risk."
      },
      {
        title: "Peer competition in AI education",
        evidence: "Institutions are racing to show leadership in AI-ready curriculum and research capability.",
        implication: "A strategic platform story can support both academic brand and operational results."
      }
    ],
    whyNow:
      "Georgia Tech's urgency comes from the collision of technical readiness and institutional coordination. The campus likely has plenty of AI experimentation already; the executive need is to turn that energy into governed capability that supports research, teaching, and operations. The strongest account strategy is to show how a trusted AI platform can help Georgia Tech move fast without letting adoption fragment across units.",
    outreach: {
      angle: "Governed AI infrastructure for a technically advanced public research university.",
      opener:
        "Where is Georgia Tech seeing the most pressure to convert AI experimentation into scalable institutional capability?",
      value: "Increase research and learning velocity while giving IT and governance teams a controlled adoption path.",
      meeting: "Recommend a use-case mapping session across research acceleration, student support, and IT governance."
    },
    stakeholders: commonStakeholders,
    risks: [
      "Strong technical users may prefer bespoke tooling",
      "Decentralized AI experimentation across departments",
      "Public-sector procurement complexity",
      "Need for measurable academic and operational outcomes",
      "Governance requirements for research and student data"
    ],
    actions: [
      "Lead with technical credibility and governed scale.",
      "Engage research and CIO stakeholders together rather than sequentially.",
      "Position faculty enablement as a competitive advantage for AI-ready education.",
      "Build the first meeting around converting experiments into an institutional roadmap."
    ],
    hook:
      "Georgia Tech has the technical readiness to move quickly on AI, but the strategic opportunity is governed scale. We can help turn distributed experimentation into trusted institutional capability across research, learning, and operations."
  }
};

const statuses: MomentumStatus[] = ["Emerging", "Exploring", "Scaling", "Institutionalizing"];

export function normalizeUniversityName(value: string) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

export function createGenericBriefing(rawName: string): UniversityBriefing {
  const cleanName = rawName.trim() || "Selected University";
  const scoreSeed = cleanName.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const score = 68 + (scoreSeed % 19);
  const status = statuses[Math.min(2, Math.floor((score - 58) / 12))];

  return {
    name: cleanName,
    status,
    score,
    summary:
      `${cleanName} shows credible AI adoption momentum, with likely pressure from student usage, faculty experimentation, administrative efficiency needs, and peer competition.`,
    signals: [
      {
        title: "AI governance conversation forming",
        evidence: "Higher Education institutions are increasingly formalizing AI guidance across academic and administrative settings.",
        implication: "A governance-first conversation can create executive relevance before a tool evaluation begins."
      },
      {
        title: "Student AI adoption rising",
        evidence: "Students are normalizing AI assistance for drafting, research, coding, and study workflows.",
        implication: "Leadership may need institution-wide enablement and policy clarity."
      },
      {
        title: "Faculty experimentation expanding",
        evidence: "Instructors are testing AI for course design, feedback, research synthesis, and assessment support.",
        implication: "Faculty enablement can become a constructive entry point that avoids a pure automation narrative."
      },
      {
        title: "Operational efficiency pressure",
        evidence: "Advising, financial aid, IT service, HR, and research administration teams face persistent workload demand.",
        implication: "Administrative productivity can create a near-term value case for enterprise AI adoption."
      },
      {
        title: "Peer institution competition",
        evidence: "Universities are racing to demonstrate credible AI readiness to students, faculty, donors, and employers.",
        implication: "AI adoption can be framed as institutional competitiveness and strategic relevance."
      },
      {
        title: "Procurement scrutiny increasing",
        evidence: "AI tools trigger new review requirements around privacy, accessibility, security, and responsible use.",
        implication: "A vendor that brings governance artifacts early can reduce friction and build trust."
      }
    ],
    whyNow:
      `${cleanName} is likely reaching the point where informal AI usage is outpacing institutional coordination. The urgency is to convert scattered experimentation into a governed capability that supports students, faculty, researchers, and staff without increasing privacy or trust risk. For an Account Director, the opportunity is to help leadership make AI adoption deliberate: tied to student outcomes, research productivity, and operational capacity rather than isolated pilots.`,
    outreach: {
      angle: "Governed AI adoption for academic quality, student support, and operational capacity.",
      opener:
        `How is ${cleanName} thinking about the transition from AI experimentation to institution-wide enablement and governance?`,
      value: "Reduce unmanaged usage while improving service responsiveness, faculty productivity, and student support.",
      meeting: "Propose a 30-minute discovery session with IT, academic leadership, and innovation stakeholders to map high-value use cases and governance needs."
    },
    stakeholders: commonStakeholders,
    risks: [
      "Faculty skepticism about academic quality and integrity",
      "Privacy and student data concerns",
      "Budget fragmentation across schools and administrative units",
      "Procurement complexity for AI vendors",
      "Decentralized decision making and uneven policy interpretation"
    ],
    actions: [
      "Engage the Provost around institution-wide AI governance.",
      "Position OpenAI as a strategic transformation partner, not a point solution.",
      "Lead with faculty enablement and student support before automation.",
      "Map CIO requirements for secure access, controls, and adoption measurement.",
      "Use one academic and one administrative use case to anchor the first executive conversation."
    ],
    hook:
      `${cleanName} appears ready to move from distributed AI experimentation toward governed institutional adoption. We can help create a practical operating model that improves student support, faculty enablement, and administrative capacity while protecting institutional trust.`
  };
}
