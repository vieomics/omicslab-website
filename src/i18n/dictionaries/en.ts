import { TextSegment } from "../types";
import { policiesEn } from "./policies/en";
import { guideEn } from "./guides/en";

const subscription = {
  subtitle: "Subscription",
  title: "Four Tiers, from Individual to Business",
  paragraph:
    "Limits — workspaces, members and concurrent jobs — scale by tier, while compute and storage stay usage-based.",
  tiers: [
    {
      name: "Individual",
      highlight: "Individual learners",
      price: "100,000 VND",
      period: "/month",
      features: [
        "1 workspace",
        "1 organization member, 1 member per workspace",
        "1 Studio session and 1 analysis job at once",
        "Support SLA: response within 7 business days",
        "Storage billed by usage",
        "The full platform feature set",
      ],
      cta: "Sign up with Individual",
      ctaHref: "https://platform.omicslab.io",
    },
    {
      name: "Lite",
      highlight: "Individuals and small teams",
      price: "1,000,000 VND",
      period: "/month",
      features: [
        "Up to 2 workspaces",
        "1 organization member, 3 members per workspace",
        "5 Studio sessions and 5 analysis jobs at once",
        "LIMS included by default",
        "Support SLA: response within 24 business hours",
        "Storage billed by usage",
        "The full platform feature set",
      ],
      cta: "Sign up with Lite",
      ctaHref: "https://platform.omicslab.io",
    },
    {
      name: "Pro",
      highlight: "Most popular",
      price: "10,000,000 VND",
      period: "/month",
      features: [
        "Up to 20 workspaces",
        "10 organization members, 30 members per workspace",
        "50 Studio sessions and 50 analysis jobs at once",
        "LIMS included by default",
        "Support SLA: response within 24 business hours",
        "Storage billed by usage",
        "The full platform feature set",
      ],
      cta: "Sign up with Pro",
      ctaHref: "https://platform.omicslab.io",
    },
    {
      name: "Business",
      highlight: "Self-customizable",
      price: "Custom",
      period: "by request",
      features: [
        "Custom limits sized to your business",
        "On-premises or private (air-gapped) deployment",
        "LIMS and plugin integrations to spec",
        "Priority support — contract and SLA agreed separately",
        "A dedicated quote and pricing",
      ],
      cta: "Talk to us",
      ctaHref: "/contact",
    },
  ],
};

const topup = {
  subtitle: "Top-Up",
  title: "Pay for What You Use",
  paragraph:
    "Top up your organization wallet and spend it on compute, storage and, when applicable, the platform fee as you go. The platform fee is currently 0 VND/hour through 31 December 2026.",
  lines: [
    [
      { strong: "Top-up:" },
      {
        text: " Fund your wallet via SePay/VietQR. The balance covers compute, storage and the platform fee — top-up invoices carry 10% VAT, subscriptions 0%.",
      },
    ],
    [
      { strong: "Storage:" },
      {
        text: " 500 VND/GB per month, deducted monthly from your organization balance.",
      },
    ],
    [
      { strong: "Compute:" },
      {
        text: " 8,868 VND/hour for 16 CPUs / 32 GB RAM on GreenNode.",
      },
    ],
    [
      { strong: "Platform fee:" },
      {
        text: " 0 VND/hour through 31 December 2026 (normally 1,000 VND/hour) while jobs run — also applies on your own infrastructure, and covers platform maintenance only.",
      },
    ],
    [
      { strong: "Pipelines:" },
      {
        text: " Community pipelines such as nf-core and bacass are free — you only pay for compute and storage. Custom OmicsLab pipelines are built to your request and priced per sample, from 100,000 VND/sample.",
      },
    ],
  ] as TextSegment[][],
  storage: {
    title: "Object Storage (Marketplace)",
    specs: [
      { label: "Storage quota", value: "Unlimited" },
      { label: "Download speed", value: "10 Gbps" },
      { label: "HTTP GET/HEAD", value: "5000 req/s" },
      { label: "Data transfer", value: "Unlimited" },
      { label: "Billing", value: "Pay as you go" },
      { label: "Price", value: "500 VND/GB per month" },
    ],
  },
};

const usageCosts = {
  title: "Platform Usage Costs",
  items: [
    [
      { strong: "Platform fee:" },
      {
        text: " 0 VND/hour through 31 December 2026 (normally 1,000 VND/hour) while a job runs.",
      },
    ],
    [
      { strong: "Compute cost:" },
      {
        text: " depends on the analysis and the infrastructure provider. The cost is determined by the relevant provider's public pricing.",
      },
    ],
    [
      { strong: "Storage (S3) cost:" },
      {
        text: " is billed at the pricing of the storage provider the customer chooses, based on capacity, storage duration and any related fees (if any).",
      },
    ],
  ] as TextSegment[][],
  note: "Compute and storage costs are separate from the platform fee. The platform fee is 0 VND/hour through 31 December 2026; the standard rate is 1,000 VND/hour. Customers can view the relevant provider's pricing before use. The applicable price and estimated total are determined by the actual configuration and services selected.",
};

export const en = {
  site: {
    name: "Omicslab",
    tagline: "OMICS x AI",
    legalName: "VIEOMICS COMPANY LIMITED",
    address: "No. 10 Song Thao, Tan Son Hoa Ward, Ho Chi Minh City, Vietnam",
    taxLabel: "Tax ID",
    taxId: "0319713358",
    phoneLabel: "Phone",
    phone: "(+84) 364002059",
    zalo: "0364 002 059",
    zaloHref: "https://zalo.me/0364002059",
  },
  nav: {
    home: "Home",
    about: "About",
    contact: "Contact",
    guide: "Guide",
    guideWritten: "Written guide",
    guideVideos: "Video tutorials",
    solutions: "Solutions",
    bioinformaticsServices: "Bioinformatics Services",
    bioinformaticsGuide: "What is bioinformatics?",
    dataPlatform: "Omicslab Platform",
    metagenomics: "Metagenomics",
    methylation: "DNA methylation",
    variants: "Variants",
    blog: "Blog",
    blogHowTos: "How Tos",
    blogArticles: "Articles",
    blogFundamentals: "Fundamentals",
    blogProducts: "Products",
    docs: "Docs",
    mobileMenu: "Mobile Menu",
    languageSwitcher: "Switch language",
    switchTo: "Tiếng Việt",
  },
  footer: {
    copyright: "© 2026 Omicslab. All rights reserved.",
    platform: "Omicslab platform",
    productOf: "A product of",
    legalLabel: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  policies: policiesEn,
  guide: guideEn,
  cookieConsent: {
    title: "Traffic analytics",
    message:
      "This website uses Google Analytics cookies to understand how visitors use the site. The cookie is only enabled after you press Accept; if you decline, Google Analytics is not loaded and no cookie is set. Declining does not affect your ability to view the site.",
    accept: "Accept",
    decline: "Decline",
  },
  common: {
    comingSoon: "Coming soon",
    clear: "Clear",
    tags: "Tags",
    share: "Share",
    shareFacebook: "Share on Facebook",
    shareLinkedIn: "Share on LinkedIn",
    home: "Home",
    all: "All",
    noPosts: "No posts found matching your criteria.",
    noBlogs: "No blogs found.",
    readMore: "Read more",
    recentArticles: "Recent Articles",
    relatedArticles: "Related articles",
    browseAllArticles: "Browse all articles",
    breadcrumb: "Breadcrumb",
    aboutAuthor: "About the author",
    googleScholar: "Google Scholar",
    linkedin: "LinkedIn",
    github: "GitHub",
    tableOfContents: "Table of Contents",
    copy: "Copy",
    copied: "Copied!",
    noDate: "No date",
    anonymous: "Anonymous",
    scrollToTop: "scroll to top",
    zaloLabel: "Chat Zalo",
    zaloAria: "Chat with Omicslab on Zalo",
    viewOnGitHub: "View on GitHub",
    contactUs: "Contact us",
    readInOtherLanguage: "Read in Vietnamese",
  },
  authors: {
    vieomics: { title: "Founder @ Vieomics" },
  },
  home: {
    hero: {
      title: "End-to-End Dry-Lab Bioinformatics Services",
      paragraph:
        "One platform for your entire dry lab: manage users, data, tools and compute in a single place. Omicslab runs on any cloud, with pre-integrated Vietnamese providers such as CloudFly and GreenNode available pay-as-you-go. It also supports your own high-performance Slurm clusters. If you already have a system in place, we help you integrate with it rather than replace it outright — expanding your compute capacity exactly when you need it.",
      primaryCta: "Start on Omicslab",
      secondaryCta: "Read the docs",
    },
    services: {
      subtitle: "Platform & Services",
      title: "Your Entire Dry Lab on One Platform",
      paragraph:
        "Manage users, data, tools and compute infrastructure in one bioinformatics platform, with deployment options that fit your existing setup and professional services for custom requests.",
      items: [
        {
          title: "Manage Users, Data, Tools and Compute",
          paragraph:
            "Comprehensive access control and monitoring across the analysis system. Admins create organizations and workspaces, and manage users and resources. Analysts take those resources, build their own tools or use built-in ones (nf-core) to analyse data, deliver results and view them directly on the platform. Every data operation is logged and reviewed, keeping data provenance safe and its use traceable.",
          cta: "Open the platform",
        },
        {
          title: "Integrate Your Infrastructure",
          paragraph:
            "Deploy the platform on-premises, connect your own Slurm HPC cluster, and bring your existing pipelines across with minimal effort. Storage is purchased by quota, so you only pay for the capacity you choose.",
          cta: "Deployment docs",
        },
        {
          title: "Pay and Run, Fully Managed",
          paragraph:
            "Everything is ready: sign in, pick an nf-core pipeline such as rnaseq or sarek, set parameters and resources, then hit run — compute on CloudFly or GreenNode, storage, and results returned straight to the platform. Tuned mainly for Nextflow and nf-core, but not limited to them: beside Studio environments like RStudio, JupyterLab and VS Code, any web application deployed with Docker can run too.",
          cta: "Read the docs",
        },
        {
          title: "Project-Based Bioinformatics Services",
          paragraph:
            "You already have a Slurm HPC cluster and S3-compatible storage, and you want to grow production without tearing down the existing cluster — the platform integrates with your infrastructure, letting part of the cluster move to development while capacity scales up for production. Sensitive datasets such as NIPT (human genomic data) are handled only in a self-hosted deployment that runs entirely on your own infrastructure, where data stays in your environment: the platform uploads and stores data, creates samples with cohort management, and auto-triggers pre-configured pipelines at scale (via built-in mini-LIMS features). Its plugin architecture lets you integrate full LIMS capabilities when sensitive data is involved.",
          cta: "Talk to us",
        },
      ],
    },
    howItWorks: {
      subtitle: "How it works",
      title: "A Complete End-to-End Flow on the Platform",
      paragraph:
        "From creating your organization to getting results — every step happens in one place, on the platform.",
      steps: [
        {
          title: "Create your organization",
          paragraph:
            "Set up your organization, invite your team and activate your license by paying the subscription bill.",
        },
        {
          title: "Add infrastructure and storage",
          paragraph:
            "Cloud and HPC are pre-configured and ready to run — pick CloudFly, GreenNode or an Slurm cluster and pay as you go, with no configuration on your side. Already have compute and S3-compatible storage? Connect it instead.",
        },
        {
          title: "Select your input data",
          paragraph:
            "Choose the files to analyse in the data browser — upload them or pull them from your existing storage.",
        },
        {
          title: "Choose a pipeline and run",
          paragraph:
            "Run Nextflow and nf-core, or any pipeline with a preconfigured schema (bash, Snakemake and more) — parameters, resources, logs and results stay end-to-end on the platform.",
        },
      ],
      noteLabel: "Note",
      note: "Running on your own infrastructure? The platform fee is 0 VND/hour through 31 December 2026 (normally 1,000 VND/hour); compute and storage are billed by your provider.",
    },
    platforms: {
      subtitle: "Works with",
      title: "Clouds, Pipelines and Tools You Already Use",
      paragraph:
        "Built to work with any cloud and any storage, Omicslab is tuned first for Vietnam's own providers — CloudFly and GreenNode — so you can keep your research data in-country and your processing aligns with the Personal Data Protection Law (Law No. 91/2025/QH15) and Decree No. 356/2025/ND-CP, which replaced Decree No. 13/2023/ND-CP.",
      items: [
        { title: "CloudFly", detail: "Vietnam cloud — Hanoi, Da Nang, HCMC" },
        {
          title: "GreenNode",
          detail: "Greennode (VNG Cloud) - Ho Chi Minh City",
        },
        { title: "Slurm HPC", detail: "Your own cluster, connected via SDK" },
        {
          title: "Nextflow",
          detail:
            "Mainly Nextflow & nf-core, not limited — extend easily with bash, Snakemake, etc.",
        },
        {
          title: "Storage",
          detail:
            "S3-compatible object storage — bought by quota, or bring your own",
        },
        {
          title: "Studio",
          detail: "Galaxy, Streamlit, RStudio, etc. — or any Docker web app",
        },
      ],
    },
    customers: {
      subtitle: "Our Customers",
      title: "Research Groups Working With Omicslab",
      paragraph:
        "Some of the research groups we work with are listed below. We name only the groups that have agreed to be listed.",
      cta: "Visit the research group",
      members: [
        {
          initials: "NTD",
          name: "Nguyen Thanh Danh Lab",
          affiliation:
            "T.D. Nguyen Research Group, Institute of Advanced Technology, Vietnam Academy of Science and Technology (VAST)",
          location: "Ho Chi Minh City, Vietnam",
          focus:
            "The group's work covers the synthesis and characterisation of hybrid materials, sensors for toxic compounds and heterogeneous catalysts.",
          link: "https://sites.google.com/view/nguyensresearchgroup/thanh-danh-nguyen",
        },
      ],
    },
    about: {
      title: "End-to-End Dry-Lab Bioinformatics Services, Built in Vietnam",
      paragraph1:
        "Omicslab is developed by Vieomics Company Limited. We deliver an end-to-end dry-lab service: a bioinformatics platform for users, data, tools and compute, plus the professional services that surround it.",
      cta: "Explore on GitHub",
      badge: {
        line1: "Omics",
        line2: "Dry-Lab Services",
        line3: "Platform & Professional",
      },
    },
    cta: {
      title: "Ready to Modernise Your Dry Lab?",
      titleAccent: "Start on Omicslab",
      paragraph:
        "Create an account and run your first pipeline, or contact us to migrate your pipelines, set up HPC and discuss custom bioinformatics services.",
      button: "Contact for Work",
    },
    faq: {
      subtitle: "FAQ",
      title: "Any Questions? Answered",
      paragraph:
        "Below are answers to some of the most common questions we receive.",
      items: [
        {
          question: "What is Omicslab?",
          answer:
            "Omicslab is an end-to-end dry-lab bioinformatics service. It provides a bioinformatics platform to manage users, data, tools and compute infrastructure, plus professional services for customer-specific analyses that integrate tightly with the platform.",
        },
        {
          question: "Does Omicslab operate outside Vietnam?",
          answer:
            "Currently, Vieomics **operates the Omicslab Platform only in Vietnam** and works with **Vietnamese people or persons living in Vietnam**, and multinational collaborations. Data and compute provided by Vieomics are **located in Vietnam**; we do not currently operate the Platform abroad.",
        },
        {
          question: "Can I migrate my existing pipelines and infrastructure?",
          answer:
            "Yes. Deploy the platform on-premises or in your own cloud, register your Slurm HPC cluster via the SDK and connect your storage, then bring your pipelines as Git repositories. Migration is designed to require minimal effort.",
        },
        {
          question: "Which pipelines can I run?",
          answer:
            "Any nf-core or Nextflow pipeline, and any Git repository that provides a run script and a parameter schema. Popular choices include rnaseq, sarek, scrnaseq, chipseq, atacseq, methylseq, ampliseq, mag, taxprofiler and rnafusion. MultiQC and Nextflow reports are rendered directly in the browser.",
        },
        {
          question: "Which clouds and infrastructure are supported?",
          answer:
            "Omicslab runs wherever you do: any cloud, your own Slurm HPC cluster registered via the SDK, or a fully on-premises deployment — with native provisioning for Vietnam's CloudFly and GreenNode, and storage you can buy by quota or bring yourself, including CloudFly/VNG object storage and your own buckets. Where you choose infrastructure located in Vietnam, keeping workloads in-country is supported by design, aligning with Vietnam's Personal Data Protection Law (Law No. 91/2025/QH15) and Decree No. 356/2025/ND-CP. Air-gapped and self-hosted environments are available on request.",
        },
        {
          question: "Do I need my own compute and storage?",
          answer:
            "No. New users can pay and get everything ready — compute, storage and pipelines — then start running right away. Create an account at platform.omicslab.io; no credit card is required to sign up.",
        },
        {
          question: "Where is my data stored?",
          answer:
            "In the storage you choose. Storage is S3-compatible object storage, so it can be CloudFly/VNG, your own bucket, or Amazon S3 — the AWS Hanoi Local Zone has been generally available since June 2026, letting S3 data be stored inside Vietnam. For the storage and compute that Vieomics provides, the regional instance is designed to keep customer data inside Vietnam with no cross-border transfer, supporting compliance with Vietnam's Personal Data Protection Law (Law No. 91/2025/QH15) and Decree No. 356/2025/ND-CP on cross-border transfer and data-processing impact assessment. Where you connect your own storage, cloud or servers (BYOC), the location of that data depends on the infrastructure you choose and operate — Vieomics does not control or guarantee it.",
        },
        {
          question: "How much does it cost?",
          answer:
            "Pricing depends on your plan, storage and compute usage. Contact us for a quote — we offer project-based contracts as well as pay-as-you-go platform usage.",
        },
      ],
    },
    blog: {
      subtitle: "Our Blogs",
      title: "Our Recent News",
      paragraph:
        "Explore the latest blogs and solutions from OmicsLab, offering tailored bioinformatics services and solutions.",
    },
    contact: {
      subtitle: "Contact us",
      title: "Let's work together on your bioinformatics needs.",
      locationLabel: "Our Location",
      emailLabel: "Email Us",
      email: "contact@omicslab.io",
    },
  },
  aboutPage: {
    title: "About Us",
    description: "Learn more about Omicslab and our team.",
    whatWeDo: {
      subtitle: "What we do",
      title: "The platform and the services around it",
      paragraph:
        "Omicslab combines a bioinformatics platform with the work needed to run it in a real laboratory. An engagement can cover only the platform, only a defined project, or both.",
      items: [
        {
          title: "Platform engineering",
          paragraph:
            "We develop and operate the Omicslab Platform: organization and workspace management, data and tool catalogs, job execution and result viewers.",
        },
        {
          title: "Infrastructure integration",
          paragraph:
            "We connect existing Slurm HPC clusters, S3-compatible storage and cloud accounts, or work within a self-hosted deployment on infrastructure the customer controls.",
        },
        {
          title: "Professional services",
          paragraph:
            "We develop and integrate pipelines, support migration from existing workflows, and provide training or platform-operation support within the agreed scope.",
        },
      ],
    },
    approach: {
      subtitle: "How we work",
      title: "Start from the system you already have",
      paragraphs: [
        "Most engagements begin with a short scoping conversation: what the analysis needs to produce, which data and infrastructure are already available, and where the current process breaks down. The deployment model, data boundaries and responsibilities are documented before implementation starts.",
        "Where an existing cluster, storage system or pipeline can be kept, we integrate with it rather than replacing it. For self-hosted and integrated deployments, the result should be a system the customer can operate and audit in its own environment.",
      ],
      links: [
        { label: "Explore the platform", href: "/solutions/data-platform" },
        {
          label: "Explore bioinformatics services",
          href: "/dich-vu-tin-sinh-hoc",
        },
        { label: "Read the user guide", href: "/guide" },
      ],
    },
    team: {
      title: "Meet Our Team",
      publicationsTitle: "Publications",
      members: [
        {
          designation:
            "Founder @ Vieomics | Ex-DNAnexus | Scaling Multi-Omics Infrastructure & AI",
          quote: [
            "I founded Vieomics with the aim of taking scientific research beyond the boundaries of academic publication and turning it into technology, products and solutions with practical value.",
            "Having worked in bioinformatics at DNAnexus — a leading computational biotechnology company — I realised that research and product development are not two separate paths. I want to build in Vietnam a substantive R&D ecosystem where researchers and businesses can focus on their expertise, instead of spending time and resources on intermediate work such as infrastructure investment, governance and technology operations.",
            "More importantly, research results should not stop at the laboratory or at scientific publications. They should be able to continue to be developed, validated and deployed as products within the Vieomics ecosystem itself. I believe technology should serve research and product development, not become a barrier to them.",
          ],
          quoteAttribution: "Giang Nguyen, Founder @ Vieomics",
          publications: [
            {
              title:
                "Biogenic fabrication of a gold nanoparticle sensor for detection of Fe³⁺ ions using a smartphone and machine learning",
              authors: "Dang, K.-P. T., Nguyen, T. T.-G., Cao, T.-D., et al.",
              venue: "RSC Advances",
              details: "14(29), 20466–20478",
              year: "2024",
              href: "https://doi.org/10.1039/d4ra03265a",
            },
            {
              title:
                "A novel signature predicts recurrence risk and therapeutic response in breast cancer patients",
              authors: "Tran, Q. H., Than, V. T., Luu, P. L., et al.",
              venue: "International Journal of Cancer",
              details: "148(11), 2848–2856",
              year: "2021",
              href: "https://doi.org/10.1002/ijc.33512",
            },
            {
              title:
                "Predicting the severity of COVID-19 patients using the CD24-CSF1R index in whole blood samples",
              authors: "Thanh, D. N., Nguyen, T. G. T., Le, T. V., et al.",
              venue: "Heliyon",
              details: "9(3), e13945",
              year: "2023",
              href: "https://doi.org/10.1016/j.heliyon.2023.e13945",
            },
            {
              title:
                "Colorimetric detection of ampicillin using a gold nanoparticle–aptamer sensor: Integrating portable readout and smartphone-based online machine learning",
              authors:
                "Nguyen, L.-K.-T., Nguyen, T.-T.-G., Cao, T.-D., et al.",
              venue: "Journal of Environmental Chemical Engineering",
              details: "120935",
              year: "2025",
              href: "https://doi.org/10.1016/j.jece.2025.120935",
            },
            {
              title:
                "Identification of GRB10 Expression as a Novel Blood Biomarker for Prognosis of COVID-19 Severity",
              authors: "Truong, N. M., Nguyen, T. T. G., Vo, U., et al.",
              venue:
                "International Conference on the Development of Biomedical Engineering in Vietnam (BME9)",
              details: "IFMBE Proceedings, 917–929",
              year: "2022",
              href: "https://doi.org/10.1007/978-3-031-44630-6_73",
            },
          ],
        },
      ],
    },
  },
  contactPage: {
    subtitle: "Before you write",
    title: "A short message with the essentials is enough",
    paragraph:
      "We read every message. To reply with something useful, the points below are usually enough; if a detail is missing, we will ask.",
    items: [
      {
        title: "The analysis goal",
        paragraph:
          "What the analysis should produce, and the biological or operational question behind it.",
      },
      {
        title: "The data and its constraints",
        paragraph:
          "Data type, approximate size, and whether it is public, simulated or subject to a specific access condition.",
      },
      {
        title: "The environment",
        paragraph:
          "Whether you already have a cloud account, Slurm cluster or on-premises infrastructure, and which parts you want to keep.",
      },
    ],
    support: {
      title: "Already using the platform?",
      paragraph:
        "The user guide covers organization setup, billing, workspaces and analyses. The support policy describes the support channels and scope.",
      guideLabel: "Open the user guide",
      supportLabel: "Read the support policy",
    },
  },
  blogPage: {
    title: "Blog",
    description: "Explore the latest blogs and solutions from Omicslab.",
    searchPlaceholder: "Search posts...",
    searchPipelines: "Search pipelines...",
    searchInfrastructure: "Search infrastructure blogs...",
    terminologyNote:
      "Bioinformatics has a lot of specialized terminology. Technical terms are kept in English so their original meaning is preserved.",
    paginationLabel: "Pagination",
    paginationPrevious: "Previous",
    readingTimeSuffix: "min read",
    paginationNext: "Next",
    guides: {
      title: "Infrastructure Guides",
      paragraph:
        "Technical guides for setting up and managing HPC infrastructure. Each guide can be customized to your specific requirements.",
    },
    topics: {
      title: "Blog topics",
      subtitle: "Every post, grouped by topic",
      description:
        "All Omicslab posts collected under a small set of topics, so a subject or a series can be read end to end.",
      intro:
        "Posts are grouped by topic below. Where a subject spans several articles, the series order is shown so the parts can be read in sequence.",
      columnPost: "Post",
      columnSeries: "Series",
      columnDate: "Date",
      postsSuffix: "posts",
      browseAll: "Browse all posts",
      browseTopics: "Browse by topic",
    },
    serviceBox: {
      title: "Bioinformatics services",
      text:
        "Omicslab analyses NGS data and deploys its platform on your HPC or cloud. See how the service works.",
      linkLabel: "Bioinformatics services →",
    },
  },
  solutions: {
    index: {
      title: "Solutions",
      subtitle: "Bioinformatics solutions for multiomics research",
      paragraph:
        "Five paths cover most requests: the managed Omicslab Platform, Microbial analysis (Metagenomics), DNA methylation analysis, variant analysis (WGS, WES, cohort variants), and Custom Solutions for pipeline development, infrastructure integration and private deployments. The five can be combined, and an existing system can be integrated rather than replaced.",
      metadataDescription:
        "Bioinformatics solutions for multiomics analysis, data management, and pipeline execution.",
    },
    metagenomics: {
      metadataTitle: "Microbial analysis (Metagenomics)",
      metadataDescription:
        "Microbial analysis on the Omicslab Platform: shotgun metagenomics, 16S/ITS amplicon, bacterial genome assembly, viral genomes, functional profiling and MAGs with nf-core/taxprofiler, bacass, viralrecon, ampliseq, funcscan and mag.",
      serviceType: "Metagenomics analysis on the Omicslab Platform",
      title: "Microbial analysis (Metagenomics)",
      subtitle:
        "From raw reads to community composition, functional potential and microbial genomes — on a reproducible platform.",
      intro:
        "Metagenomics asks which organisms are present, what genes they carry and how the community changes. Omicslab gives you a place to run the standard pipelines, keep raw and processed data together, and retain the parameters and versions behind each result. The same project can hold isolate genomes, amplicon runs and shotgun runs, so results can be compared without moving files between systems.",
      blog: {
        title: "Sample analyses from real data",
        subtitle:
          "Worked examples on public data, with the guide for each analysis and how to read the results.",
        slugs: [
          "pa-st1971-genome-amr-analysis",
          "shotgun-metagenomics-taxprofiler",
          "hbv-ngs-analysis-guide",
          "reading-hbv-ngs-results",
          "bacterial-genome-assembly-without-coding",
          "bla-ndm-on-omicslab",
          "how-to-run-nf-core-pipelines-on-omicslab",
        ],
      },
      cta: {
        title: "Start with your own data",
        paragraph:
          "The platform is ready for a first project: bring a small run, compare it with the public examples, then run your own cohort.",
        primaryLabel: "Open the platform",
        primaryHref: "https://platform.omicslab.io",
        secondaryLabel: "Read the nf-core guide",
        secondaryHref: "/blogs/how-to-run-nf-core-pipelines-on-omicslab",
      },
    },
    methylation: {
      metadataTitle: "DNA methylation analysis",
      metadataDescription:
        "DNA methylation analysis from bisulfite/WGBS data with nf-core/methylseq: alignment, per-cytosine methylation, DMRs and group comparisons on the Omicslab Platform. For research use only.",
      serviceType: "DNA methylation analysis on the Omicslab Platform",
      researchOnly: {
        label: "Research Purpose Only",
        text: "These analyses are intended for research use only. They are not validated for clinical diagnosis, treatment selection or patient management.",
      },
      title: "DNA methylation analysis",
      subtitle:
        "From bisulfite/WGBS reads to per-cytosine methylation, regions and samples — on a reproducible platform.",
      intro:
        "DNA methylation is information that is not written in the base sequence. Bisulfite sequencing (WGBS or RRBS) converts unmethylated cytosines to uracil, so alignment and methylation calling need a converted reference and careful library QC. Omicslab keeps reads, references, methylation calls and the manifest of each run in the same project, so samples and groups can be compared without rebuilding the environment.",
      blog: {
        title: "Guides and examples",
        subtitle:
          "The methylation pipeline, cohort data and how to run it on the platform.",
        slugs: [
          "short-read-methylation-pipeline",
          "data-curation-harmonization-geo-cohorts",
          "how-to-run-nf-core-pipelines-on-omicslab",
        ],
      },
      cta: {
        title: "Start with your methylation data",
        paragraph:
          "Bring a small bisulfite run, check the conversion and coverage QC, then extend the same configuration to a cohort.",
        primaryLabel: "Open the platform",
        primaryHref: "https://platform.omicslab.io",
        secondaryLabel: "Read the methylation guide",
        secondaryHref: "/blogs/short-read-methylation-pipeline",
      },
    },
    variants: {
      metadataTitle: "Variant analysis (WGS, WES, cohort variants)",
      metadataDescription:
        "Variant analysis from WGS/WES on the Omicslab Platform: germline and somatic calling, gVCF and joint calling, filtering, annotation, QC and cohort comparisons. For research use only.",
      serviceType: "Variant analysis on the Omicslab Platform",
      researchOnly: {
        label: "Research Purpose Only",
        text: "These analyses are intended for research use only. They are not validated for clinical diagnosis, treatment selection or patient management.",
      },
      title: "Variant analysis (WGS, WES, cohort variants)",
      subtitle:
        "From raw reads to germline/somatic variants, gVCFs and cohort comparisons — with reproducible workflows.",
      intro:
        "Variant analysis is a chain of decisions: alignment, calling, filtering, annotation and QC. For WGS and WES, the result depends on coverage, the sample design (germline, tumour-normal, tumour-only) and how repeats and low-complexity regions are handled. At cohort scale, gVCFs and joint calling keep the representation consistent across samples. Omicslab keeps reads, references, VCF/gVCF files and the manifest of each run in the same project.",
      blog: {
        title: "Analyses and product workflows",
        subtitle:
          "Worked examples on public and benchmark data, plus the targeted-panel product workflow, with the guide for each analysis.",
        slugs: [
          "nf-variants",
          "short-read-germline-variant-calling-pipeline",
          "short-read-somatic-variant-calling-pipeline",
          "gvcf-population-scale-genotyping",
          "giab-pilot-study-benchmark-development",
          "structural-variant-calling-short-reads-challenges",
          "gatk-variant-calling-bash-workflow-pixi-part1",
        ],
      },
      cta: {
        title: "Start with your variant data",
        paragraph:
          "Bring a small WGS or WES run, check coverage and callability, then extend the same configuration to a cohort.",
        primaryLabel: "Open the platform",
        primaryHref: "https://platform.omicslab.io",
        secondaryLabel: "Read the germline guide",
        secondaryHref: "/blogs/short-read-germline-variant-calling-pipeline",
      },
    },
    dataPlatform: {
      metadataTitle: "Omicslab Platform",
      metadataDescription:
        "Omicslab - Bioinformatics research platform for data management, HPC, and tool execution.",
      serviceType: "Managed bioinformatics platform",
      title: "Omicslab Platform",
      subtitle: "Omicslab — a comprehensive bioinformatics research platform",
      intro:
        "Bioinformatics research is often fragmented into disconnected steps — from uploading data, installing tools and running jobs on a cluster to chasing results scattered across different places — which makes reproducing results difficult. Omicslab addresses this by bringing everything onto a single platform, where storage, a catalog of tools and compute resources run seamlessly together.\n\nWith Omicslab, administrators connect the system once for the whole organization — credentials, cloud providers and HPC clusters — then grant access by role (admin, contributor or viewer). Analysts simply pick a tool, fill in the parameters through a form, hit run and follow live logs right in the web interface. Every run's configuration, activity log and related cost are stored in full, so you can reproduce results at any time.",
      note: [
        { strong: "Note:" },
        { text: " For a trial or support, reach us at " },
        {
          link: {
            href: "mailto:contact@omicslab.io",
            text: "contact@omicslab.io",
          },
        },
        { text: "." },
      ] as TextSegment[],
      deployments: {
        eyebrow: "Deployment models",
        title: "Public platform or OMX-1 in your lab",
        intro:
          "Both run the same analysis stack. The choice is about the data boundary, operation and support, not a different pipeline.",
        items: [
          {
            name: "Public platform",
            label: "Managed cloud",
            description:
              "Self-service access to the Omicslab Platform on infrastructure we manage.",
            points: [
              "For non-human data, simulated or benchmark data, and lawfully published or properly de-identified public data.",
              "Omicslab manages the platform, updates and compute.",
              "Web access with subscription or usage billing.",
            ],
            ctaLabel: "Open the platform",
            ctaHref: "https://platform.omicslab.io",
            secondaryLabel: "",
            secondaryHref: "",
          },
          {
            name: "OMX-1",
            label: "Local / in-house",
            description:
              "The platform installed on a server in the lab, connected to the sequencer and the lab NAS.",
            points: [
              "For non-public human genomic and health data under a separate agreement.",
              "The customer deploys and operates the stack; Vieomics provides software, updates and support.",
              "No customer data is automatically transmitted to Vieomics; data residency follows the lab infrastructure.",
            ],
            ctaLabel: "Discuss OMX-1",
            ctaHref: "/contact",
            secondaryLabel: "Read the OMX-1 post",
            secondaryHref: "/blogs/omx-1-local-deployment",
          },
        ],
        note: [
          {
            text: "The public platform is intended only for non-human data, simulated or benchmark data, and lawfully published or properly de-identified public data. Non-public sensitive personal data is handled only through a separate, contracted local deployment. See the ",
          },
          { link: { href: "/privacy", text: "Privacy Policy" } },
          { text: " and " },
          {
            link: {
              href: "/policies/service-provision",
              text: "Service Provision Policy",
            },
          },
          { text: "." },
        ] as TextSegment[],
      },
      promo: {
        eyebrow: "Redeem · Promo code",
        title: "Lite plan — 1,000,000 VND/month, with 20,000 VND credit",
        paragraph:
          "Subscribe to the Lite plan, currently 1,000,000 VND/month, and enter the code in the promo code field to receive 20,000 VND in credit. The code is limited to 100 seats.",
        codeLabel: "Promo code",
        code: "WELCOME2VIEOMICS",
        copyLabel: "Copy code",
        copiedLabel: "Copied",
        details: [
          { label: "Plan", value: "Lite" },
          { label: "Plan price", value: "1,000,000 VND/month" },
          { label: "Value", value: "20,000 VND in credit" },
          { label: "Limit", value: "100 seats" },
        ],
        cta: "Subscribe to Lite",
        ctaHref: "https://platform.omicslab.io",
        note: [
          {
            text: "The code is entered during Lite plan checkout. See the ",
          },
          { link: { href: "/policies/pricing", text: "Pricing Policy" } },
          { text: " for how promotions are applied." },
        ] as TextSegment[],
      },
      pricing: {
        title: "Pricing",
        subscription,
        topup,
        usageCosts,
        trialNote: [
          { strong: "Note:" },
          {
            text: " The prices are for self-service use. Following the platform documentation, you create and run the analysis yourself — Vieomics does not receive your data, run everything for you and hand back the results. If you want a fully managed service, see ",
          },
          {
            link: {
              href: "/dich-vu-tin-sinh-hoc",
              text: "Bioinformatics Services",
            },
          },
          { text: ". For a trial or support, reach us at " },
          {
            link: {
              href: "mailto:contact@omicslab.io",
              text: "contact@omicslab.io",
            },
          },
          { text: "." },
        ] as TextSegment[],
        estimates: [
          {
            title: "Cost Estimate — 100 Bacterial Genome Assemblies / Month",
            columns: {
              item: "Item",
              unitPrice: "Unit Price",
              qty: "Qty",
              subtotal: "Subtotal",
            },
            rows: [
              {
                item: "Bacterial genome assembly (OmicsLab custom pipeline)",
                unitPrice: "100,000 VND/sample",
                qty: "100",
                subtotal: "10,000,000 VND",
              },
              {
                item: "Compute (16 CPUs / 32 GB on GreenNode)",
                unitPrice: "8,868 VND/hour",
                qty: "~200 hours",
                subtotal: "~1,773,600 VND",
              },
              {
                item: "Platform subscription",
                unitPrice: "1,000,000 VND/month",
                qty: "1",
                subtotal: "1,000,000 VND",
              },
              {
                item: "Storage (object storage)",
                unitPrice: "500 VND/GB",
                qty: "~5 GB/sample × 100 = ~500 GB",
                subtotal: "~250,000 VND",
              },
            ],
            totalLabel: "Estimated Total / Month",
            total: "~13,023,600 VND (~3,023,600 VND with nf-core/bacass)",
            footnote: [
              {
                text: "* Estimates based on typical bacterial genome assembly workload. Actual costs may vary. ",
              },
              { link: { href: "/contact", text: "Contact us" } },
              {
                text: " for a precise quote. New to this? Follow the step-by-step guides: ",
              },
              {
                link: {
                  href: "/blogs/how-to-run-nf-core-pipelines-on-omicslab",
                  text: "How to Run nf-core Pipelines on the Omicslab Platform",
                },
              },
              { text: " and " },
              {
                link: {
                  href: "/blogs/bacterial-genome-assembly-without-coding",
                  text: "Building a Bacterial Genome Without Writing Code",
                },
              },
              { text: "." },
            ] as TextSegment[],
          },
          {
            title: "Cost Estimate — 100 16S rRNA Samples / Month",
            columns: {
              item: "Item",
              unitPrice: "Unit Price",
              qty: "Qty",
              subtotal: "Subtotal",
            },
            rows: [
              {
                item: "16S rRNA analysis (OmicsLab custom pipeline)",
                unitPrice: "100,000 VND/sample",
                qty: "100",
                subtotal: "10,000,000 VND",
              },
              {
                item: "Compute (16 CPUs / 32 GB on GreenNode)",
                unitPrice: "8,868 VND/hour",
                qty: "~50 hours",
                subtotal: "~443,400 VND",
              },
              {
                item: "Platform subscription",
                unitPrice: "1,000,000 VND/month",
                qty: "1",
                subtotal: "1,000,000 VND",
              },
              {
                item: "Storage (object storage)",
                unitPrice: "500 VND/GB",
                qty: "~100 MB/sample × 100 = ~10 GB",
                subtotal: "~5,000 VND",
              },
            ],
            totalLabel: "Estimated Total / Month",
            total: "~11,448,400 VND (~1,448,400 VND with nf-core/ampliseq)",
            footnote: [
              {
                text: "* Estimates based on typical 16S rRNA analysis workload. Actual costs may vary. ",
              },
              { link: { href: "/contact", text: "Contact us" } },
              { text: " for a precise quote." },
            ] as TextSegment[],
          },
        ],
      },
      features: {
        title: "Key Features",
        items: [
          {
            title: "Organization",
            paragraph:
              "Create and manage organizations with members, roles and credentials. Support independent and reproducible analyses across groups with organization-specific computing resources.",
          },
          {
            title: "Compute Integration",
            paragraph:
              "Connect to Slurm HPC clusters for compute-intensive analysis. Jobs are launched and monitored via a user-friendly web interface.",
          },
          {
            title: "Tools Integration",
            paragraph:
              "Easy integration and execution of community-developed workflows (such as nf-core) as well as custom pipelines. Supports multi-omics data analysis.",
          },
          {
            title: "Data Storage",
            paragraph:
              "Secure, scalable storage for datasets. Organize data by project, type, and analysis. Raw or processed data can be stored and shared using role-based access control (RBAC), where the data source can be registered with the object-storage credential service.",
          },
        ],
      },
      gettingStarted: {
        title: "Quick start",
        steps: [
          "Create your organization",
          "Pay for your subscription",
          "Top up your wallet",
          "Create a workspace",
          "Upload your data",
          "Select the data to run the pipeline",
          "Wait for the pipeline to finish and check the result",
        ],
        notes: [
          "Pipelines can be triggered automatically for cohorts.",
          "Data can be configured to sync from your sequencing machine.",
        ],
        videoTitle: "Omicslab Platform - Bioinformatics analysis platform",
        tutorialsLink: "Open the full video page",
        tutorialsTitle: "Video tutorials",
        tutorialsDescription:
          "Six recordings that follow the quick-start steps. The overview above shows the complete flow; select a video below to play it here.",
      },
    },
  },
  bioinformaticsServices: {
    metadataTitle: "Bioinformatics Services",
    metadataDescription:
      "Bioinformatics services in Vietnam: NGS data analysis (genomics, transcriptomics, metagenomics, variant analysis), deployment of the Omicslab platform on your HPC or cloud, and reproducible pipelines.",
    serviceType: "Bioinformatics analysis services and platform deployment",
    title: "Bioinformatics services",
    subtitle:
      "From raw sequencing reads to a reported, reproducible result — analysis services, and the Omicslab platform to run them on your own infrastructure.",
    intro:
      "Bioinformatics (tin sinh học) applies computing and statistics to large biological datasets — in practice, mostly sequencing reads from NGS platforms. Turning reads into a defensible result involves quality control, alignment, variant or abundance calling, annotation, and reporting, with software versions and parameters recorded so the result can be rerun and checked.\n\nOmicslab is developed by Vieomics in Vietnam. The offering combines a managed platform — users, data, tools and compute in one workspace — with project-based analysis services around it. The public, platform-managed service is intended for non-human data (microorganisms, plants, animals, environmental samples), simulated or benchmark data, and lawfully published or properly de-identified public data. Human genomic or health data belongs in a separate, contracted self-hosted deployment on the customer's own infrastructure; see the Privacy Policy for the full scope.",
    guideLink: {
      label: "New to the field? Read “Tin sinh học là gì?”",
      href: "/tin-sinh-hoc",
    },
    services: {
      title: "What the service covers",
      subtitle:
        "Each area links to a worked solution with example analyses on public data.",
      items: [
        {
          title: "Genome and variant analysis",
          description:
            "WGS, WES and targeted panels: germline and somatic variant calling, ACMG/ClinVar annotation, and cohort-scale reanalysis with recorded versions.",
          href: "/solutions/variants",
        },
        {
          title: "Metagenomics and microbial analysis",
          description:
            "Shotgun metagenomics, 16S/ITS amplicon, bacterial genome assembly, antimicrobial-resistance screening and functional profiling.",
          href: "/solutions/metagenomics",
        },
        {
          title: "Methylation and epigenomics",
          description:
            "Bisulfite/WGBS analysis with nf-core/methylseq: alignment, per-cytosine methylation, differentially methylated regions and group comparisons.",
          href: "/solutions/methylation",
        },
        {
          title: "Data platform, HPC and cloud",
          description:
            "Deployment of the Omicslab platform on your cluster or cloud tenancy, with workspace roles, storage, audit and job scheduling managed in one place.",
          href: "/solutions/data-platform",
        },
        {
          title: "Custom pipelines and automation",
          description:
            "Project-based pipeline development and integration — including MLflow experiment tracking and model deployment for machine-learning classifiers.",
          href: "/contact",
        },
        {
          title: "All solutions",
          description:
            "The full solution catalogue, including worked examples run on public datasets with guides for each analysis.",
          href: "/solutions",
        },
      ],
    },
    process: {
      title: "How a project runs",
      subtitle:
        "The steps below are the ones used for the worked examples linked from this site.",
      steps: [
        {
          title: "Discuss the question and inspect the data",
          text: "We first fix the clinical or research question, the label or target, and the input data format, then check sample metadata and read quality before any pipeline is chosen.",
        },
        {
          title: "Design the pipeline and try it on sample data",
          text: "A reproducible pipeline (typically Nextflow/nf-core) is configured and run on a small public or sample dataset, so output format and runtime can be checked before the full cohort.",
        },
        {
          title: "Run the analysis on Omicslab",
          text: "Jobs run in a workspace with fixed software versions, parameters and seeds recorded — on our managed infrastructure, or on your HPC/cloud in a self-hosted deployment.",
        },
        {
          title: "Deliverables and interpretation support",
          text: "You receive the result tables and figures, the exact pipeline configuration that produced them, and support reading the results — including their limits.",
        },
      ],
    },
    blog: {
      title: "Worked examples from the blog",
      subtitle:
        "More than 200 articles and guides on this site document the pipelines end to end, on public data.",
      slugs: [
        "pa-st1971-genome-amr-analysis",
        "shotgun-metagenomics-taxprofiler",
        "bacterial-genome-assembly-without-coding",
        "how-to-run-nf-core-pipelines-on-omicslab",
        "nanopore-gpu-dorado-basecalling",
        "ai-model-breast-cancer-workflow-part1",
      ],
    },
    faq: {
      title: "Bioinformatics services — frequently asked questions",
      subtitle: "Short answers; the linked solution pages show each workflow in more detail.",
      items: [
        {
          question: "What is bioinformatics?",
          answer:
            "Bioinformatics is the computational analysis of biological data — most commonly sequencing reads — covering quality control, alignment or assembly, variant and abundance estimation, annotation, and statistics. The goal is a result that another researcher can rerun and verify.",
        },
        {
          question: "What does a bioinformatics service include?",
          answer:
            "Typically: assessment of the input data, a reproducible pipeline run on suitable infrastructure, result tables and figures, the exact configuration used, and support interpreting the output. Omicslab offers this both as a self-serve platform you operate yourself and as project-based analysis services.",
        },
        {
          question: "What is the difference between the platform and a project service?",
          answer:
            "With the platform, your team runs standard pipelines itself in a workspace (you control data, versions and compute). With a project service, we run the analysis for a defined question and deliver the results and configuration. Many customers use the platform after an initial project.",
        },
        {
          question: "Can human genomic data be uploaded to the public platform?",
          answer:
            "The public, platform-managed service is intended only for non-human data, simulated or benchmark data, and lawfully published or properly de-identified public data. Human genomic or health data is handled through a separate, contracted self-hosted deployment on the customer's own infrastructure. See the Privacy Policy for details.",
        },
        {
          question: "How is pricing structured?",
          answer:
            "The platform uses prepaid plans and top-ups based on actual use; project services are scoped per analysis. Because scope varies widely (data volume, pipelines, support), contact us with your dataset size and target outputs for a concrete estimate.",
        },
        {
          question: "Do I need to write code?",
          answer:
            "Not for standard pipelines: in Studio you select a pipeline, fill in parameters, and monitor logs in the browser. Custom development, HPC setup, and unusual analyses are handled as project services.",
        },
      ],
    },
    note: {
      label: "Scope of use",
      text: "Analyses on the public, platform-managed service are intended for research use with non-human, simulated/benchmark, or lawfully published/de-identified data. Human genomic or health data requires a separate self-hosted deployment on the customer's infrastructure. See the Privacy Policy and Terms of Service.",
    },
    cta: {
      title: "Discuss your dataset",
      paragraph:
        "Tell us the assay, sample count and question you want answered. We will outline a pipeline and the data format needed for a first run.",
      primaryLabel: "Open the platform",
      primaryHref: "https://platform.omicslab.io",
      secondaryLabel: "Contact us",
      secondaryHref: "/contact",
    },
  },
  bioinformaticsGuide: {
    metadataTitle: "What is bioinformatics?",
    metadataDescription:
      "What bioinformatics is: a definition, the steps of a typical NGS analysis, applications in clinical genomics, agriculture and the environment, the skills and tools involved, and the limits that come up in practice.",
    title: "What is bioinformatics?",
    subtitle:
      "Bioinformatics in plain terms: what the work actually involves, what it can and cannot answer, and how a sequencing dataset becomes a result someone else can check.",
    intro:
      "Bioinformatics (tin sinh học in Vietnamese) is the use of computation and statistics to analyse biological data. In practice it usually means sequencing reads: millions of short or long fragments of DNA or RNA that have to be quality-checked, placed, counted and interpreted before anything biological can be claimed.\n\nThe term covers both the software and the reasoning around it — which reference to use, how to split samples that come from the same patient, what a threshold means at a given prevalence, and which steps have to be repeated inside each cross-validation fold. The computing is the easy part to describe; the decisions are what make a result defensible.",
    sections: [
      {
        title: "What a sequencing analysis involves",
        paragraphs: [
          "A typical NGS analysis runs through a fixed sequence of steps. Reads are quality-controlled and trimmed, then aligned to a reference genome (or assembled de novo when no suitable reference exists). Variant or abundance calling follows: SNPs, indels and structural variants for genome data, counts and differential expression for RNA, taxonomic composition and functional potential for metagenomics.",
          "Annotation puts those calls in context — gene models, population frequencies, clinical assertions, pathway databases. Finally the result is summarised, with the software versions, parameters and random seeds recorded so the analysis can be rerun. A result that cannot be rerun is a claim, not evidence.",
        ],
      },
      {
        title: "Where it is used",
        paragraphs: [
          "Clinical and cancer genomics: germline and somatic variant interpretation for rare disease and oncology, with ACMG/AMP classification and ClinVar/COSMIC evidence. Agriculture and aquaculture: breeding-value estimation, marker-assisted selection, pathogen and antimicrobial-resistance surveillance. Environment and microbiology: community profiling, isolate genomes, functional annotation. Research: cohort-scale reanalysis, method comparison, and reproducible pipelines for publication.",
          "The same tools appear across these fields; what changes is the label, the acceptable error cost, and the regulatory setting. A classifier with a good AUC in a case–control cohort is not automatically a screening test — prevalence changes predictive values, and a screening programme confirms positives with a diagnostic assay.",
        ],
      },
      {
        title: "Skills and tools",
        paragraphs: [
          "Day to day, the work needs a Linux environment, a job scheduler (Slurm on HPC, or a cloud equivalent), workflow managers such as Nextflow/nf-core or WDL/Cromwell, and enough Python or R to inspect tabular output and make figures. Domain knowledge matters at least as much: knowing which reference build is current, why batch effects can look like biology, and when a variant is a technical artefact.",
          "Most established analyses are already packaged as community pipelines. The judgement is in choosing one, configuring it correctly for the question, and reading the output critically — not in writing a new aligner.",
        ],
      },
      {
        title: "Common limits",
        paragraphs: [
          "Several failure modes recur. Treating many correlated features as independent evidence leads to overfitting on small cohorts. Selecting features or normalising on the whole dataset before splitting leaks validation information into training. Reading assembly statistics (N50, contig counts) as accuracy. And accepting a machine-learning result without calibration, external validation or a baseline comparison.",
          "None of these are exotic; they appear in published work regularly. Reporting the negative controls, the split design and the exact configuration is what separates a usable analysis from an optimistic one.",
        ],
      },
    ],
    checklist: {
      title: "Questions worth answering before starting",
      subtitle: "Each of these changes the pipeline, the statistics, or both.",
      items: [
        {
          title: "What is the question, precisely?",
          text: "Case–control, triage vs screening, differential expression, or assembly quality each imply different labels, metrics and validation designs.",
        },
        {
          title: "Which reference and annotation version?",
          text: "Results are only comparable within a stated genome build and annotation release; record both.",
        },
        {
          title: "How are samples related?",
          text: "Repeated patients, batches and collection sites must not sit on both sides of a train/validation boundary.",
        },
        {
          title: "What will be reported, and to whom?",
          text: "A research figure, a clinical report and a regulatory submission need different levels of evidence and audit trail.",
        },
      ],
    },
    faq: {
      title: "Bioinformatics — frequently asked questions",
      subtitle:
        "Short answers for readers comparing options; the services page describes how a project runs.",
      items: [
        {
          question: "Is bioinformatics the same as computational biology?",
          answer:
            "They overlap heavily and are often used interchangeably. In common usage, bioinformatics tends to mean the methods and software that process biological data, while computational biology leans toward modelling biological systems. The boundary is not strict.",
        },
        {
          question: "Do I need to know how to program?",
          answer:
            "For standard pipelines, no: platforms such as Omicslab let you choose a pipeline, fill in parameters and follow the logs in a browser. Custom analyses, HPC setup and method development do need scripting.",
        },
        {
          question: "What data do I need to provide?",
          answer:
            "Usually raw reads (FASTQ) with sample metadata: which sample belongs to which patient, group or condition, plus collection and preparation details. Metadata problems are a more common blocker than file size.",
        },
        {
          question: "How long does an analysis take?",
          answer:
            "Runtime depends on assay, depth and cohort size: a bacterial genome can finish in minutes, while a large cohort or a de novo assembly can take hours. Scoping, checking and interpretation usually take longer than the compute.",
        },
        {
          question: "Can I trust a result without validating it?",
          answer:
            "Internal cross-validation is a stability check, not an external test. Claims about performance in a new population need an independent cohort, and clinical claims need prospective evaluation.",
        },
      ],
    },
    related: {
      title: "Where to go next",
      subtitle: "The landing pages and example analyses that follow from this overview.",
      links: [
        { label: "Bioinformatics services", href: "/dich-vu-tin-sinh-hoc" },
        { label: "Omicslab Platform", href: "/solutions/data-platform" },
        { label: "Variant analysis", href: "/solutions/variants" },
        { label: "Metagenomics", href: "/solutions/metagenomics" },
        { label: "Read the blog", href: "/blogs" },
      ],
    },
    cta: {
      title: "Start from a real dataset",
      paragraph:
        "Pick a small public dataset and run it end to end, or contact us with your own data and question.",
      primaryLabel: "Open the platform",
      primaryHref: "https://platform.omicslab.io",
      secondaryLabel: "Bioinformatics services",
      secondaryHref: "/dich-vu-tin-sinh-hoc",
    },
  },
  errorPage: {
    title: "404 Page",
    description: "The page you are looking for does not exist.",
  },
  notFound: {
    heading: "We Can't Seem to Find The Page You're Looking For.",
    paragraph:
      "Oops! The page you are looking for does not exist. It might have been moved or deleted.",
    button: "Go To Home",
  },
  globalNotFound: {
    heading: "404 - Page Not Found",
    paragraph: "The page you are looking for does not exist.",
    homeVi: "Trang chủ (Tiếng Việt)",
    homeEn: "Home (English)",
  },
  metadata: {
    siteDescription:
      "End-to-end dry-lab bioinformatics services. Manage users, data, tools and compute on one platform — migrate your pipelines with minimal effort or pay and run everything.",
    home: {
      title: "Omicslab — End-to-End Dry-Lab Bioinformatics Platform",
      description:
        "End-to-end dry-lab bioinformatics services. Manage users, data, tools and compute on one platform — migrate your pipelines with minimal effort or pay and run everything.",
    },
    about: {
      title: "About Us",
      description:
        "Omicslab is developed by Vieomics in Vietnam: a bioinformatics platform for users, data, tools and compute, plus professional services for custom analysis and infrastructure integration.",
    },
    blog: {
      title: "Bioinformatics Blog",
      description:
        "Technical guides and notes on bioinformatics pipelines, HPC infrastructure, containers, workflow reproducibility and data analysis.",
    },
    contact: {
      title: "Contact",
      description:
        "Contact Omicslab for platform access, pipeline integration, HPC setup and custom bioinformatics services.",
    },
    guide: {
      title: "User Guide",
      description:
        "Step-by-step instructions for the Omicslab Platform: organizations, billing, workspaces, analyses, Studio and support.",
    },
    guideVideos: {
      title: "Video tutorials",
      description:
        "Seven video walkthroughs of the Omicslab Platform: account registration, workspaces, LIMS/Cohorts, samplesheets, the Viewer and Studio.",
    },
    privacy: {
      title: "Personal Data Protection & Privacy Policy",
      description:
        "How Omicslab collects, uses, stores and protects personal data under Vietnamese law and international security standards.",
    },
    terms: {
      title: "Terms of Service",
      description: "The terms that govern your use of the Omicslab Platform.",
    },
  },
};

export type Dictionary = typeof en;
