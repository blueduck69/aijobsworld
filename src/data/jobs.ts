export type Workplace = "Remote" | "Hybrid" | "On-site";
export type Seniority = "Junior" | "Mid" | "Senior" | "Staff" | "Lead";
export type Category =
  | "Machine Learning"
  | "Research"
  | "Applied AI"
  | "Infrastructure"
  | "Data"
  | "Product";

export type Job = {
  id: string;
  title: string;
  company: string;
  initials: string;
  brandColor: string;
  location: string;
  workplace: Workplace;
  seniority: Seniority;
  category: Category;
  salaryMin: number;
  salaryMax: number;
  tags: string[];
  postedDaysAgo: number;
  featured?: boolean;
  description: string[];
  responsibilities: string[];
  requirements: string[];
};

export const seniorities: Seniority[] = ["Junior", "Mid", "Senior", "Staff", "Lead"];

export const categories: Category[] = [
  "Machine Learning",
  "Research",
  "Applied AI",
  "Infrastructure",
  "Data",
  "Product",
];

export const jobs: Job[] = [
  {
    id: "northwind-senior-ml-engineer",
    title: "Senior ML Engineer",
    company: "Northwind AI",
    initials: "NW",
    brandColor: "#1b5bff",
    location: "Remote (Europe)",
    workplace: "Remote",
    seniority: "Senior",
    category: "Machine Learning",
    salaryMin: 165,
    salaryMax: 195,
    tags: ["PyTorch", "LLM fine-tuning", "Inference"],
    postedDaysAgo: 1,
    featured: true,
    description: [
      "Northwind AI builds retrieval and ranking models for a search product used by 40 million people a month. The team owns the models end to end, from dataset construction through to what runs in production.",
      "You would join a group of nine engineers who ship weekly, work directly with the product team, and keep a hard line between experiments that look promising and models that actually hold up under live traffic.",
    ],
    responsibilities: [
      "Own the training loop for ranking and retrieval models, from data curation to evaluation.",
      "Cut inference latency on the serving stack without trading away ranking quality.",
      "Design offline evals that predict online results closely enough to trust.",
      "Review designs and mentor two mid-level engineers on the team.",
    ],
    requirements: [
      "Four or more years shipping ML models to production, ideally in search or recommendations.",
      "Strong Python and PyTorch, comfortable reading the source when the docs run out.",
      "Experience with GPU inference, batching and quantisation trade-offs.",
      "Clear written communication: your design docs are the way you persuade people.",
    ],
  },
  {
    id: "cobalt-research-scientist-alignment",
    title: "Research Scientist, Alignment",
    company: "Cobalt Labs",
    initials: "CL",
    brandColor: "#7c3aed",
    location: "Berlin, Germany",
    workplace: "Hybrid",
    seniority: "Senior",
    category: "Research",
    salaryMin: 150,
    salaryMax: 210,
    tags: ["RLHF", "Evals", "Transformers"],
    postedDaysAgo: 3,
    description: [
      "Cobalt Labs is a research group working on making language models more reliable when they are asked to do open-ended work. We publish, we take evals seriously, and we do not run the lab on demos.",
      "This role sits on the alignment team, three days a week in our Kreuzberg office, with the rest of the week yours.",
    ],
    responsibilities: [
      "Design and run experiments on preference learning and reward modelling.",
      "Build evaluations that survive contact with a new model release.",
      "Write up results as internal reports and external papers.",
      "Work with the infrastructure team to make training runs reproducible.",
    ],
    requirements: [
      "A PhD or equivalent research experience in ML, NLP or a closely related field.",
      "Hands-on training experience with transformer models at scale.",
      "Comfortable with ambiguity: half of your experiments will fail and that is the job.",
      "A track record of published or open-sourced research is a strong plus.",
    ],
  },
  {
    id: "fieldnote-applied-ai-engineer",
    title: "Applied AI Engineer (Agents)",
    company: "Fieldnote",
    initials: "FN",
    brandColor: "#0f766e",
    location: "Remote (Americas)",
    workplace: "Remote",
    seniority: "Mid",
    category: "Applied AI",
    salaryMin: 130,
    salaryMax: 165,
    tags: ["TypeScript", "RAG", "Agents"],
    postedDaysAgo: 2,
    description: [
      "Fieldnote turns site visits into structured reports for construction inspectors. Inspectors talk, we transcribe, and the model turns it into the paperwork they used to fill out by hand.",
      "You would own the agent layer: tool calling, retrieval over inspection codes, and the guardrails that stop a confident model from inventing a regulation.",
    ],
    responsibilities: [
      "Ship agent workflows that handle real inspection footage and messy audio.",
      "Own retrieval quality over a large, legally sensitive document corpus.",
      "Instrument the product so you can see exactly where a run went wrong.",
      "Pair with the two founders on what to build next.",
    ],
    requirements: [
      "Two or more years building production web apps in TypeScript.",
      "You have shipped something that calls an LLM API and survived real users.",
      "Comfort with evaluation: you measure quality instead of eyeballing outputs.",
      "Bonus: experience in a regulated domain such as construction or insurance.",
    ],
  },
  {
    id: "tessera-computer-vision-engineer",
    title: "Computer Vision Engineer",
    company: "Tessera Health",
    initials: "TH",
    brandColor: "#be123c",
    location: "Boston, MA",
    workplace: "On-site",
    seniority: "Senior",
    category: "Machine Learning",
    salaryMin: 170,
    salaryMax: 205,
    tags: ["Medical imaging", "PyTorch", "CUDA"],
    postedDaysAgo: 5,
    description: [
      "Tessera Health reads radiology scans so that a radiologist can spend their attention on the images that need it. Our models run on hardware inside the hospital, not in a distant cloud.",
      "The team is 14 people, split between clinical, engineering and regulatory work, and sits together in the Seaport.",
    ],
    responsibilities: [
      "Improve segmentation and detection models on CT and MRI studies.",
      "Package models for on-premise deployment with tight memory budgets.",
      "Work with radiologists to turn clinical feedback into measurable labels.",
      "Support regulatory submissions with reproducible evaluation reports.",
    ],
    requirements: [
      "Three or more years of computer vision experience in a regulated or safety-critical setting.",
      "Fluency in PyTorch and a working knowledge of CUDA optimisation.",
      "Experience with DICOM data and clinical imaging pipelines.",
      "Attention to documentation: reviewers will read everything you write.",
    ],
  },
  {
    id: "marlowe-data-engineer-pipelines",
    title: "Data Engineer, Training Pipelines",
    company: "Marlowe",
    initials: "MR",
    brandColor: "#b45309",
    location: "London, UK",
    workplace: "Hybrid",
    seniority: "Mid",
    category: "Data",
    salaryMin: 95,
    salaryMax: 125,
    tags: ["Spark", "Airflow", "Datasets"],
    postedDaysAgo: 4,
    description: [
      "Marlowe licenses a large, messy archive of financial filings to research teams. Your job is turning that archive into training data people can actually trust.",
      "You would work alongside two ML engineers and a data curator, with two days a week in the Farringdon office.",
    ],
    responsibilities: [
      "Build and monitor batch pipelines that produce versioned training sets.",
      "Track provenance for every document so a model can be traced back to its sources.",
      "Cut the time to build a new dataset from weeks to days.",
      "Write the tests that catch silent data corruption before it reaches a model.",
    ],
    requirements: [
      "Three or more years of data engineering with Spark or an equivalent framework.",
      "Strong SQL and Python, and opinions about schema design.",
      "Experience orchestrating pipelines with Airflow or Dagster.",
      "You have debugged a pipeline at 2am and wrote down what you learned.",
    ],
  },
  {
    id: "kestrel-robotics-ml-engineer",
    title: "Robotics ML Engineer",
    company: "Kestrel Robotics",
    initials: "KR",
    brandColor: "#0369a1",
    location: "Zurich, Switzerland",
    workplace: "On-site",
    seniority: "Staff",
    category: "Machine Learning",
    salaryMin: 160,
    salaryMax: 200,
    tags: ["ROS 2", "Reinforcement learning", "Sim2real"],
    postedDaysAgo: 7,
    description: [
      "Kestrel Robotics builds picking arms for warehouse operators who cannot find enough staff. The robots work in cold rooms, at odd angles, on packaging nobody designed for them.",
      "Our lab in Zurich has three cells running most days. You would be in the building, because sim-to-real transfer does not happen over a video call.",
    ],
    responsibilities: [
      "Own grasping policies from simulation through to a live cell.",
      "Close the sim-to-real gap with better domain randomisation and real-world data.",
      "Set the technical direction for perception and control interfaces.",
      "Mentor engineers across the perception and controls teams.",
    ],
    requirements: [
      "Five or more years in robotics ML, with shipped hardware in the loop.",
      "Experience with reinforcement learning or imitation learning for manipulation.",
      "Strong C++ and Python, comfortable in ROS 2.",
      "Willingness to be hands-on with the hardware, including the boring parts.",
    ],
  },
  {
    id: "paragraph-ai-product-designer",
    title: "AI Product Designer",
    company: "Paragraph",
    initials: "PG",
    brandColor: "#4d7c0f",
    location: "Remote (Worldwide)",
    workplace: "Remote",
    seniority: "Mid",
    category: "Product",
    salaryMin: 110,
    salaryMax: 145,
    tags: ["Figma", "Prototyping", "Prompt design"],
    postedDaysAgo: 6,
    description: [
      "Paragraph makes a writing tool for people who draft long documents for a living: policy, legal, grants. Our users care about citations more than flourish.",
      "We are a team of 11 and we are looking for the first designer who is genuinely comfortable with a model in the middle of the interface.",
    ],
    responsibilities: [
      "Design flows where a model's output is easy to check, edit and reject.",
      "Prototype with real model calls instead of static mocks.",
      "Own the design of the citation and review experience end to end.",
      "Build the component vocabulary the front-end team works from.",
    ],
    requirements: [
      "Three or more years designing software products, with a portfolio that shows the thinking.",
      "You have shipped an interface that involves generated content or automation.",
      "Fluent in Figma and comfortable wiring a prototype to an API.",
      "Strong writing, since most of the interface is words.",
    ],
  },
  {
    id: "solvex-mlops-engineer",
    title: "MLOps Engineer",
    company: "Solvex",
    initials: "SX",
    brandColor: "#1b5bff",
    location: "Amsterdam, Netherlands",
    workplace: "Hybrid",
    seniority: "Senior",
    category: "Infrastructure",
    salaryMin: 120,
    salaryMax: 155,
    tags: ["Kubernetes", "vLLM", "Observability"],
    postedDaysAgo: 8,
    description: [
      "Solvex runs LLM inference for European insurers and banks that cannot send data to a US API. Everything we serve runs in a customer's own cloud tenancy.",
      "You would own the serving platform: the scheduler, the model servers, and the numbers that tell us whether a customer is getting their money's worth.",
    ],
    responsibilities: [
      "Operate vLLM and TGI deployments across three cloud providers.",
      "Build capacity planning that survives a customer's Monday morning spike.",
      "Make GPU cost and latency visible to every engineering team.",
      "Automate model rollouts with rollback that actually works.",
    ],
    requirements: [
      "Four or more years running production infrastructure, two of them with ML workloads.",
      "Deep Kubernetes experience and a healthy suspicion of YAML.",
      "Experience with GPU scheduling and inference servers.",
      "Strong Terraform and observability practice.",
    ],
  },
  {
    id: "hana-junior-data-scientist-nlp",
    title: "Junior Data Scientist, NLP",
    company: "Hana Analytics",
    initials: "HA",
    brandColor: "#0f766e",
    location: "Remote (Europe)",
    workplace: "Remote",
    seniority: "Junior",
    category: "Data",
    salaryMin: 55,
    salaryMax: 70,
    tags: ["Python", "spaCy", "SQL"],
    postedDaysAgo: 1,
    description: [
      "Hana Analytics helps customer support teams find the themes inside 200,000 tickets. Most of the work is unglamorous text cleaning and careful counting, and it changes what clients do the following Monday.",
      "This is a first role for someone who wants to be taught properly: you would pair with a senior data scientist for your first three months.",
    ],
    responsibilities: [
      "Build and maintain text classification pipelines for client ticket data.",
      "Validate themes against samples and report what the model gets wrong.",
      "Write the summaries clients read, in plain language.",
      "Improve the shared Python library the team uses every day.",
    ],
    requirements: [
      "A degree or a self-taught portfolio in a quantitative field.",
      "Comfortable Python and SQL, with some NLP library experience.",
      "Patience for messy text and a habit of checking your own numbers.",
      "Based in a European timezone.",
    ],
  },
  {
    id: "bright-meridian-lead-ai-engineer",
    title: "Lead AI Engineer",
    company: "Bright Meridian",
    initials: "BM",
    brandColor: "#ff5c2b",
    location: "Remote (Worldwide)",
    workplace: "Remote",
    seniority: "Lead",
    category: "Applied AI",
    salaryMin: 180,
    salaryMax: 230,
    tags: ["Systems design", "Leadership", "Evaluation"],
    postedDaysAgo: 9,
    description: [
      "Bright Meridian is a 30-person logistics software company. Our customers ask their fleet data questions in plain English; we turn that into answers they can defend in an audit.",
      "We need a lead who can hold the whole picture: the model, the retrieval, the permissions, and the three engineers who will build it with you.",
    ],
    responsibilities: [
      "Set the technical direction for the AI product surface.",
      "Own the evaluation harness and the quality bar that gates releases.",
      "Grow a team of three to six engineers over the next year.",
      "Work with security to keep customer data inside the agreed boundary.",
    ],
    requirements: [
      "Six or more years in software engineering, with two leading an ML or AI team.",
      "You have taken an LLM feature from prototype to a paying customer.",
      "Comfortable making architecture calls and living with the consequences.",
      "Experience hiring and mentoring engineers.",
    ],
  },
  {
    id: "otter-and-pine-prompt-engineer",
    title: "Prompt Engineer",
    company: "Otter & Pine",
    initials: "OP",
    brandColor: "#7c3aed",
    location: "Remote (Americas)",
    workplace: "Remote",
    seniority: "Mid",
    category: "Applied AI",
    salaryMin: 100,
    salaryMax: 130,
    tags: ["Evals", "Writing", "LLM ops"],
    postedDaysAgo: 12,
    description: [
      "Otter & Pine builds a customer-service assistant for outdoor retailers, where the answer to half the questions is buried in a product manual from 2016.",
      "The job is part writer, part test engineer: you write the instructions, then you prove they work across a few thousand real conversations.",
    ],
    responsibilities: [
      "Write and maintain system prompts for four customer deployments.",
      "Grow the regression suite that catches prompt changes before customers do.",
      "Analyse failure cases and turn them into new test fixtures.",
      "Document what works so the rest of the team is not guessing.",
    ],
    requirements: [
      "Two or more years in a writing-heavy technical role.",
      "You have built evaluations for an LLM feature, even a small one.",
      "Basic Python for scripting test runs.",
      "Precise, plain writing with no filler.",
    ],
  },
  {
    id: "quill-research-engineer-multimodal",
    title: "Research Engineer, Multimodal",
    company: "Quill Research",
    initials: "QR",
    brandColor: "#0369a1",
    location: "Paris, France",
    workplace: "Hybrid",
    seniority: "Senior",
    category: "Research",
    salaryMin: 125,
    salaryMax: 165,
    tags: ["JAX", "Diffusion", "Video"],
    postedDaysAgo: 10,
    description: [
      "Quill Research is a small lab studying how models learn from video. We train on a modest cluster, so most of the interesting work is in the method rather than the budget.",
      "The team publishes openly and meets in person two days a week near République.",
    ],
    responsibilities: [
      "Implement and train video diffusion models on our internal cluster.",
      "Build data filters that improve a corpus without a bigger compute bill.",
      "Reproduce results from recent papers and report where they break.",
      "Maintain the training code so others can run your experiments.",
    ],
    requirements: [
      "Three or more years of hands-on deep learning research or engineering.",
      "Experience with diffusion models or large video models.",
      "JAX or PyTorch at a level where you can debug a training run.",
      "A published paper or an open-source release you are proud of.",
    ],
  },
];
