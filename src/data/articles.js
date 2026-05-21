export const ARTICLES = [
  {
    slug: 'centralized-ai-infrastructure-will-break',
    number: '01',
    category: 'Infrastructure',
    title: 'Why Centralized AI Infrastructure Will Break Before AI Slows Down',
    excerpt: 'A structural analysis of why hyperscale data centers alone cannot sustain the pace of AI growth, and what comes next.',
    date: 'May 2025',
    readTime: '9 min read',
    coverStyle: 1,
    image: '/images/Dragaura Product 3.webp',
    heroImage: '/images/Dragaura Product 1.webp',
    sections: [
      {
        heading: null,
        paragraphs: [
          "The assumption built into most AI infrastructure roadmaps is that we scale centrally. Larger campuses. Denser racks. More gigawatts per site. It is a reasonable extrapolation from the last decade of cloud computing. It is also structurally wrong.",
          "AI workloads are not cloud workloads at greater scale. They are categorically different in their physical demands. A traditional rack supporting cloud applications draws between 3 and 5 kilowatts. A rack running modern AI inference draws 50 to 150 kilowatts. NVIDIA's current-generation GB200NVL72 rack reaches 132 kilowatts at peak, and roadmap configurations for Blackwell Ultra architectures push individual racks beyond 900 kilowatts. That is not incremental growth. It is a fundamental change in what a data centre must do per square metre of floor space, and it invalidates most of the design assumptions underlying facilities built in the previous decade.",
        ],
      },
      {
        heading: 'The Power Density Problem',
        paragraphs: [
          "Most existing data centres were not engineered for this density. The cooling infrastructure, power distribution, and floor loading assumptions made during their construction were calibrated to a different era of computing. Retrofitting these facilities is possible but expensive, slow, and often limited by the structural reality of the buildings themselves.",
          "New hyperscale facilities can be designed to handle higher density. But their construction is increasingly bottlenecked by factors that have nothing to do with engineering. In India, interstate transmission lines take 30 to 36 months to complete before land acquisition disputes are factored in, which routinely add years to the overall timeline. The government's National Electricity Plan has allocated approximately $110 billion for transmission infrastructure through 2032, expanding the network from 485,000 to 648,000 circuit-kilometres and adding nine new high-voltage direct current links. The investment is real. The timelines are not aligned with the pace of AI adoption.",
          "Cooling water access compounds this further. Liquid cooling is increasingly required for high-density AI racks, placing data centres in direct competition with agricultural and municipal water supply in water-stressed regions. As AI campuses scale toward gigawatt capacity, this is no longer an engineering footnote. It is a resource allocation problem with political dimensions.",
        ],
      },
      {
        heading: 'India Is Not an Exception, It Is the Leading Edge',
        paragraphs: [
          "India's AI adoption is accelerating at a pace that makes the infrastructure gap particularly acute. Enterprise AI deployments, public sector digitisation, and consumer-facing AI applications are scaling simultaneously. India's installed data centre capacity stood at 1.26 gigawatts in April 2025, up from just 0.3 gigawatts in 2018. Industry projections require that figure to reach 9.2 gigawatts by 2030, a seven-fold increase in five years. AI data centres alone are expected to generate 40 to 50 terawatt-hours of additional electricity demand annually by that point, rising from under 1 percent of India's national grid today to an estimated 3 to 5 percent.",
          "The grid constraints in India are not temporary. Rapid urbanisation, industrial growth, and the electrification of transport and industry are all competing for capacity on transmission networks that were not designed for this aggregate load. By 2030, the data centre sector alone could require 9.5 to 12 gigawatts of continuous power supply, comparable to the entire baseload demand of a mid-sized Indian state. Adding multi-gigawatt AI campuses to already stressed urban corridors does not solve that equation. It compounds it.",
          "There is also the concentration risk. India currently has the majority of its data centre capacity clustered across four metropolitan markets: Mumbai, Chennai, Delhi NCR, and Hyderabad. When a nation's AI compute sits in four urban nodes, every grid disturbance, every cooling failure, every supply chain disruption becomes a systemic event. Concentration that looks like efficiency in normal conditions looks like fragility under stress.",
        ],
      },
      {
        heading: 'The Structural Correction',
        paragraphs: [
          "Distributed infrastructure is not a workaround. It is the structurally correct answer to a problem that centralised architecture cannot solve. Spreading compute across a large number of smaller nodes, embedded in existing buildings, telecom sites, and industrial campuses, allows aggregate capacity to grow without creating localised grid crises. It reduces transmission requirements. It improves inference latency for users distributed across a large geography.",
          "The economics reinforce the physics. A distributed network of mid-density nodes, each drawing 1 to 5 megawatts from existing grid connections, can be deployed at a fraction of the timeline of a new hyperscale campus. It does not require new transmission infrastructure. It does not require new cooling water agreements. It leverages the physical footprint that already exists.",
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
    readTime: '8 min read',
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
          "The applications driving this shift span every major industrial sector. Autonomous vehicle systems require obstacle detection within 10 milliseconds; safety-critical decisions demand under 1 millisecond. Industrial quality control systems running on production lines need to detect and flag defects within a single machine cycle, allowing no time for a round-trip to a distant data centre. Enterprise AI agents operating within corporate networks face data residency requirements that make cloud routing legally impermissible. Smart city systems managing traffic signals and utility loads require deterministic response times that probabilistic cloud latency cannot guarantee.",
          "The numbers make the physics visible. Cloud inference pipelines, accounting for network transit, processing queues, and return transmission, accumulate to 800 to 2,400 milliseconds of total response time in real-world deployments. Edge inference running on local hardware delivers results in 5 to 20 milliseconds. For an autonomous system, that difference is not a performance preference. It is the line between a functioning product and a dangerous one. Industrial facilities implementing local edge AI inference prevent 70 to 85 percent of safety-critical incidents that cloud-routed systems detect too late to act on.",
        ],
      },
      {
        heading: 'The Geography of Intelligence',
        paragraphs: [
          "The implication is architectural. If AI must reason in real time, and if latency is a hard constraint for a growing share of AI applications, then compute must be geographically close to the point of demand. Not eventually. Not as an optimisation. As a foundational requirement of the system design.",
          "This is the shift from cloud-native AI to edge-native AI. The inference workload moves out of central campuses and into the infrastructure fabric of cities and industries. Telecom towers, commercial buildings, industrial campuses, and residential clusters become compute nodes. The intelligence moves to where civilisation is, rather than civilisation sending its problems to where the intelligence currently sits.",
          "Training large models will remain centralised because the economics of training require the density that only hyperscale campuses can deliver. But inference, the part of the AI stack that responds to real-world inputs and generates outputs, is a different workload. It is latency-sensitive, geographically distributed by the nature of its users, and increasingly subject to data residency requirements that make centralised processing legally difficult in major markets.",
        ],
      },
      {
        heading: 'Infrastructure as a Strategic Layer',
        paragraphs: [
          "This creates a new infrastructure category. It is not traditional cloud. It is not consumer hardware. It is a managed network of compute nodes embedded in the built environment, orchestrated to handle AI inference workloads with the reliability and latency characteristics that the next generation of applications will require.",
          "The countries and organisations that build this layer early will have a structural advantage that compounds. Each node deployed extends the network's reach. Each application that depends on low-latency inference creates demand for more nodes. The network effect of distributed AI infrastructure is not hypothetical, it is already visible in the design decisions being made by the companies building the most demanding AI applications.",
          "For India specifically, the geometry of the opportunity is concrete. The country has over 600,000 telecom towers, more than 1.4 million commercial buildings with existing power connections, and industrial campuses spread across 37 designated Smart Cities. Each of these is a candidate compute node. The challenge is not physical footprint. It is orchestration, network design, and the operational model that turns distributed hardware into a coherent AI infrastructure layer.",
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
    readTime: '10 min read',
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
          "India's installed data centre capacity stood at 1.26 gigawatts in early 2025. Analysis puts the required figure at 7 to 10 gigawatts of compute capacity by 2030, with sovereign Indian-operated capacity expected to fill only half that gap. The IndiaAI Mission has secured Cabinet approval for Rs 10,300 crore, approximately $1.2 billion, to build computing infrastructure, develop indigenous models, and train the workforce. The Mission currently makes 38,000 GPUs available to startups and researchers at subsidised rates, with eligible users accessing compute at up to 40 percent reduced cost. These are meaningful commitments. They address the top of the stack. The foundational layer, the distributed compute network that would let AI capability reach users beyond a handful of urban markets, remains largely unbuilt.",
        ],
      },
      {
        heading: 'The Concentration Vulnerability',
        paragraphs: [
          "Concentrated AI infrastructure creates strategic vulnerabilities that distributed infrastructure eliminates. A small number of campuses means a small number of failure points. It means infrastructure sited in locations that optimise for existing grid access rather than proximity to demand. It means latency that disadvantages applications serving tier-two and tier-three cities. And it means dependence on a handful of foreign hardware vendors and hyperscale operators at every critical node of the stack.",
          "The scale of foreign commitment to India's AI infrastructure illustrates both the opportunity and the dependency. Between 2019 and 2024, India attracted approximately $60 billion in digital infrastructure investment, including $19 billion committed in 2024 alone. Microsoft announced a $17.5 billion investment over four years, its largest anywhere in Asia. Google committed $15 billion to build what it describes as its largest AI hub outside the United States, in Andhra Pradesh. These commitments represent genuine infrastructure being built on Indian soil. They also represent operational control, intellectual property, and data handling protocols that sit outside Indian governance frameworks.",
          "Data residency requirements are tightening globally. The European Union, Australia, India, and nations across the Middle East all expanded regulations in 2024 and 2025 governing where AI training data and inference workloads can physically reside. Each tightening of these requirements increases the strategic cost of infrastructure dependency. A country whose AI capability depends on foreign-operated compute cannot, by definition, guarantee compliance with its own data governance requirements.",
        ],
      },
      {
        heading: 'Beyond Digital Public Infrastructure',
        paragraphs: [
          "India's digital public infrastructure has demonstrated, repeatedly, that purpose-built national systems can leapfrog fragmented alternatives and create structural advantages at scale. Aadhaar reached 1.4 billion enrolled citizens. UPI now processes more than 18 billion transactions per month. ONDC is beginning to reshape e-commerce at the base of the market. Each was built as infrastructure, not as a product, and each created a competitive moat for the Indian economy that no foreign platform could replicate.",
          "The same logic applies to AI compute. A distributed compute layer, designed from the ground up for AI inference workloads, deployed across India's existing physical infrastructure, and operated as a domestic resource rather than a foreign dependency, would change the strategic position of every Indian AI application built on top of it. Startups would have access to low-latency compute without routing through foreign systems. Enterprises would have infrastructure that meets data residency requirements by default. Government AI systems would have operational resilience that concentrated foreign-hosted infrastructure cannot provide.",
          "The window to build this layer on favourable terms is not permanent. The $60 billion in foreign infrastructure commitments that arrived between 2019 and 2024 is building India's AI economy on foundations it does not control. Infrastructure decisions made in the next three to five years will determine the architecture of that economy for the decade that follows. The question is not whether distributed sovereign compute infrastructure is needed. The question is whether it gets built intentionally, as a strategic national asset, or gets assembled reactively, at greater cost, after the concentration problem has already become a crisis.",
          "Models can be copied, fine-tuned, and rebuilt. Infrastructure, once built by others, once locked into foreign dependencies, is far harder to replace.",
        ],
      },
    ],
  },
]
