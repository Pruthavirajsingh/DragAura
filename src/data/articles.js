export const ARTICLES = [
  {
    slug: 'centralized-ai-infrastructure-will-break',
    number: '01',
    category: 'Infrastructure',
    title: 'Why Centralized AI Infrastructure Will Break Before AI Slows Down',
    excerpt: 'A structural analysis of why hyperscale data centers alone cannot sustain the pace of AI growth, and what comes next.',
    date: 'May 2025',
    readTime: '7 min read',
    coverStyle: 1,
    image: '/images/Dragaura Product 3.webp',
    heroImage: '/images/Dragaura Product 1.webp',
    sections: [
      {
        heading: null,
        paragraphs: [
          "The assumption built into most AI infrastructure roadmaps is that we scale centrally. Larger campuses. Denser racks. More gigawatts per site. It is a reasonable extrapolation from the last decade of cloud computing. It is also structurally wrong.",
          "AI workloads are not cloud workloads at greater scale. They are categorically different in their physical demands. A rack supporting traditional cloud applications draws between 5 and 10 kilowatts. A rack running modern AI inference can require 50 to 100 kilowatts or more. That is not incremental growth. That is a fundamental change in what a data centre must do per square metre.",
        ],
      },
      {
        heading: 'The Power Density Problem',
        paragraphs: [
          "Most existing data centres were not engineered for this density. The cooling infrastructure, power distribution, and floor loading assumptions made during their construction were calibrated to a different era of computing. Retrofitting these facilities is possible but expensive, slow, and often limited by the structural reality of the buildings themselves.",
          "New hyperscale facilities can be designed to handle higher density. But their construction is increasingly bottlenecked by factors that have nothing to do with engineering. Grid connection timelines in many markets now stretch to five years or more. High-voltage transmission upgrades require regulatory approvals, land negotiations, and physical construction that move on geological timescales relative to the pace of AI adoption. Cooling water access, in particular, is becoming a geopolitical variable in water-stressed regions.",
        ],
      },
      {
        heading: 'India Is Not an Exception, It Is the Leading Edge',
        paragraphs: [
          "India's AI adoption is accelerating at a pace that makes the infrastructure gap particularly acute. Enterprise AI deployments, public sector digitisation, and consumer-facing AI applications are scaling simultaneously. The demand projection of nearly 10 gigawatts of AI compute capacity by the end of this decade assumes infrastructure buildout at a rate that no single geographic concentration of data centres can realistically deliver.",
          "The grid constraints in India are not temporary. Rapid urbanisation, industrial growth, and the electrification agenda are all competing for capacity on transmission networks that were not designed for this aggregate load. Adding multi-gigawatt AI campuses to this picture creates localised grid stress that threatens stability for entire urban corridors.",
          "There is also the concentration risk. When a nation's AI compute sits in two or three campuses, every grid disturbance, every cooling failure, every supply chain disruption becomes a systemic event. Concentration that looks like efficiency in normal conditions looks like fragility under stress.",
        ],
      },
      {
        heading: 'The Structural Correction',
        paragraphs: [
          "Distributed infrastructure is not a workaround. It is the structurally correct answer to a problem that centralised architecture cannot solve. Spreading compute across a large number of smaller nodes, embedded in existing buildings, telecom sites, and campuses, allows aggregate capacity to grow without creating localised grid crises. It reduces transmission requirements. It improves inference latency for users distributed across a large geography.",
          "The companies and nations that build this distributed layer early will not simply have cheaper infrastructure. They will have infrastructure that scales with demand rather than lagging it, infrastructure that continues to function as grid stress increases rather than contributing to it.",
          "Centralised AI infrastructure will not disappear. But the idea that it can carry the full weight of AI growth, at the pace AI is actually growing, does not survive contact with physical reality. The question is not whether distributed compute becomes necessary. The question is how far behind centralised assumptions will fall before the correction arrives.",
        ],
      },
    ],
  },
  {
    slug: 'rise-of-edge-ai',
    number: '02',
    category: 'Technology',
    title: 'The Rise of Edge AI: Why Compute Is Moving Closer to Civilization',
    excerpt: 'Why cloud architecture was sufficient for the internet era, and why AI-native systems require something fundamentally different.',
    date: 'May 2025',
    readTime: '6 min read',
    coverStyle: 2,
    image: '/images/Dragaura Product 2.webp',
    heroImage: '/images/Dragaura Product 1.webp',
    sections: [
      {
        heading: null,
        paragraphs: [
          "The cloud was built to solve a specific problem: store and serve information reliably, at scale, to users distributed across geography. For twenty years it solved that problem extraordinarily well. Centralised compute, connected to the world through fibre and CDN networks, handled everything from email to video streaming to financial transactions.",
          "AI is a different problem. Not a harder version of the same problem, a categorically different one. The cloud was designed for workloads that retrieve and transmit. AI workloads reason. The distinction matters enormously when you consider what latency means for each class of system.",
        ],
      },
      {
        heading: 'When Milliseconds Define the System',
        paragraphs: [
          "For a video streaming service, a 100-millisecond delay is invisible. The buffer hides it. For a real-time AI system, a 100-millisecond delay can be the difference between a functional product and a broken one.",
          "Consider the range of applications that are either already deployed or in active development: industrial quality control systems that flag defects on a production line in motion, autonomous systems that must interpret sensor data and make decisions faster than a human reflex, enterprise AI agents running within corporate infrastructure where data cannot leave the premises, smart city infrastructure managing traffic and utilities in real time, edge robotics operating in environments where connectivity is unreliable.",
          "Each of these systems has a latency requirement that centralised cloud infrastructure cannot reliably meet, not because cloud is poorly engineered, but because physics does not negotiate. Light travels through fibre at roughly 200,000 kilometres per second. A round trip from a factory in Pune to a data centre in Mumbai and back takes measurable time. At scale, across thousands of simultaneous requests, that latency accumulates into systemic performance constraints.",
        ],
      },
      {
        heading: 'The Geography of Intelligence',
        paragraphs: [
          "The implication is architectural. If AI must reason in real time, and if latency is a hard constraint for a growing share of AI applications, then compute must be geographically close to the point of demand. Not eventually. Not as an optimisation. As a foundational requirement of the system design.",
          "This is the shift from cloud-native AI to edge-native AI. The inference workload, the part of the AI system that responds to real-world inputs and generates outputs, moves out of central campuses and into the infrastructure fabric of cities and industries. Telecom towers, commercial buildings, industrial campuses, and residential clusters become compute nodes.",
          "Training remains centralised. The models that power these systems will continue to be developed in large, high-density facilities. But deployment, the part of AI that users and systems actually interact with, distributes. The intelligence moves closer to where civilisation is.",
        ],
      },
      {
        heading: 'Infrastructure as a Strategic Layer',
        paragraphs: [
          "This creates a new infrastructure category. It is not traditional cloud. It is not consumer hardware. It is a managed network of compute nodes embedded in the built environment, orchestrated to handle AI inference workloads with the reliability and latency characteristics that the next generation of applications will require.",
          "The countries and organisations that build this layer early will have a structural advantage that compounds. Each node deployed extends the network's reach. Each application that depends on low-latency inference creates demand for more nodes. The network effect of distributed AI infrastructure is not hypothetical, it is already visible in the design decisions being made by the companies building the most demanding AI applications.",
          "Edge compute is not a feature of AI infrastructure. It is becoming the substrate.",
        ],
      },
    ],
  },
  {
    slug: 'india-sovereign-ai-infrastructure',
    number: '03',
    category: 'Strategy',
    title: 'India Needs Sovereign AI Infrastructure, Not Just AI Models',
    excerpt: 'Nations are racing to develop AI capability. But models alone are not sovereignty. Real AI sovereignty begins with compute.',
    date: 'May 2025',
    readTime: '8 min read',
    coverStyle: 3,
    image: '/images/Dragaura Product 3.webp',
    heroImage: '/images/Dragaura Product 1.webp',
    sections: [
      {
        heading: null,
        paragraphs: [
          "Every major economy is now pursuing some version of an AI strategy. Governments are funding model development, establishing research institutes, creating regulatory frameworks, and competing to attract AI talent. The framing is almost universally about models, about which nation builds the most capable AI systems, about domestic large language models, about not being dependent on foreign technology companies.",
          "This framing is incomplete. Building a model without controlling the infrastructure on which it runs is like building a navy without controlling the ports. The model is visible. The infrastructure is the actual lever of strategic independence.",
        ],
      },
      {
        heading: 'What Sovereignty Actually Requires',
        paragraphs: [
          "Compute sovereignty is not simply a matter of having data centres within national borders. It requires a full stack: the physical infrastructure to run models at scale, the power capacity to sustain that infrastructure, the deployment networks to deliver AI capability to end users across the country, and the orchestration layers to manage workloads without routing sensitive data through foreign systems.",
          "India currently has the first element in early form, a modest and growing data centre sector. It is beginning to build the second, though power capacity for AI-scale workloads remains years behind demand. The third and fourth elements, deployment networks and domestic orchestration, are largely absent. Without them, Indian AI capability exists in centralised pockets that serve urban clusters well and large parts of the country poorly.",
        ],
      },
      {
        heading: 'The Concentration Vulnerability',
        paragraphs: [
          "Concentrated AI infrastructure creates strategic vulnerabilities that distributed infrastructure eliminates. A small number of campuses means a small number of failure points. It means infrastructure sited in locations that optimise for existing grid access rather than proximity to demand. It means latency that disadvantages applications serving tier-two and tier-three cities. And it means dependence on a handful of foreign hardware vendors and hyperscale operators at every critical node of the stack.",
          "The countries that will have genuine AI sovereignty are the ones that build compute into the fabric of their infrastructure, distributed, domestically operated, and close enough to the population that AI systems can function with the latency and reliability characteristics that real applications require. This is not a futuristic scenario. It is a near-term infrastructure investment decision.",
        ],
      },
      {
        heading: 'Beyond Digital Public Infrastructure',
        paragraphs: [
          "India's digital public infrastructure, Aadhaar, UPI, ONDC, the account aggregator framework, has demonstrated that purpose-built national infrastructure can leapfrog more fragmented approaches and create structural advantages at scale. The same logic applies to AI compute.",
          "A distributed compute layer, designed from the ground up for AI inference workloads, deployed across India's existing physical infrastructure, and operated as a domestic resource rather than a foreign dependency, would change the strategic position of every Indian AI application built on top of it. Startups would have access to low-latency compute without routing through foreign systems. Enterprises would have infrastructure that meets data residency requirements by default. Government AI systems would have operational resilience that concentrated foreign-hosted infrastructure cannot provide.",
          "The window to build this layer on favourable terms is not permanent. Infrastructure decisions made in the next three to five years will determine the architecture of India's AI economy for the decade that follows. The question is not whether distributed sovereign compute infrastructure is needed. The question is whether it gets built intentionally, as a strategic national asset, or gets assembled reactively, at greater cost, after the concentration problem has already become a crisis.",
          "Models can be copied, fine-tuned, and rebuilt. Infrastructure, once built by others, once locked into foreign dependencies, is far harder to replace.",
        ],
      },
    ],
  },
]
