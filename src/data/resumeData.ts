import type { ResumeData } from "@/types/resume";

/** Public-facing resume content for the website. */
export const resumeData: ResumeData = {
  name: "Nicholas Kyte",
  title: "Network Engineer | Datacenter Deployment, Peering & Automation",
  greeting: "Hello, I'm",
  summary:
    "Network engineer with experience across broadband, telecom, enterprise IT, and hyperscale datacenters. At Tenarai, I support Meta's AI datacenter networks and previously provisioned edge peering. I build tools and training that make network deployments easier to verify and hand off.",
  cvFilename: "nicholas-kyte-network-engineer.pdf",
  contact: {
    email: "nicholaskyte@proton.me",
    linkedin: "https://www.linkedin.com/in/nicholaskyte",
    github: "https://github.com/nickkyte-design",
    location: "San Francisco Bay Area",
  },
  experience: [
    {
      id: "exp-meta-dc",
      title: "Network Engineer, Datacenter Deployment",
      company: "Tenarai (contractor at Meta)",
      startDate: "07/2025",
      endDate: "Present",
      summary:
        "Provision and validate devices, circuits, and racks for AI datacenter networks, including RoCE fabrics, from pre-production through handoff.",
      highlights: [
        "Lead and coordinate provisioning work across shifts with field technicians, vendors, and partner teams.",
        "Helped clear a repair backlog by using physical-layer checks to distinguish stale tickets from faults that needed field work.",
        "Parallelized an existing console validation workflow and improved its retry handling so engineers could verify more devices in less time.",
        "Built deployment dashboards and Python workflows for zero-touch provisioning. Contributed to an operations web app for tracking work and reporting progress.",
        "Built a read-only AI tool for equipment lookups and automated operational report drafts for human review.",
        "Traced a recurring fabric switch reboot to a software compatibility issue and restored the switch to service.",
        "Wrote onboarding guides, troubleshooting procedures, and network monitoring training to help new engineers take on repair work sooner.",
      ],
    },
    {
      id: "exp-meta-peering",
      title: "Network Engineer, Peering — Circuit Provisioning",
      company: "Tenarai (contractor at Meta)",
      startDate: "10/2022",
      endDate: "07/2025",
      summary: "Turned up and validated BGP peering links with service providers.",
      highlights: [
        "Provisioned optical transport cross-connects for edge and cloud connectivity.",
        "Led edge capacity expansion projects, coordinating colocation work, bills of materials, and statements of work.",
        "Rolled out automation for interface activation and BGP peer removal, reducing manual configuration work.",
      ],
    },
    {
      id: "exp-cfm",
      title: "Inside Sales Engineer & Junior Network Administrator",
      company: "CFM-SF",
      startDate: "03/2018",
      endDate: "10/2022",
      highlights: [
        "Developed and presented industrial and municipal instrumentation proposals. Supported PLC, HMI, and SCADA systems for customers.",
        "Administered the office network, including Active Directory, virtualization, firewalls, VPNs, backups, and disaster recovery drills.",
        "Migrated the office to cloud VoIP and configured firewall rules and quality of service for voice traffic.",
      ],
    },
    {
      id: "exp-rki",
      title: "Field Service Engineer",
      company: "RKI Instruments",
      startDate: "08/2017",
      endDate: "03/2018",
      highlights: [
        "Troubleshot, repaired, tested, and calibrated analog and digital controls. Advised laboratory clients on equipment and upgrades.",
      ],
    },
    {
      id: "exp-att-premises",
      title: "Premises Technician",
      company: "AT&T",
      startDate: "05/2013",
      endDate: "08/2017",
      highlights: [
        "Installed and troubleshot Wi-Fi, routers, LAN/WAN, VoIP, and fiber and DSL access services.",
      ],
    },
    {
      id: "exp-att-splicing",
      title: "Splicing Technician",
      company: "AT&T",
      startDate: "05/2013",
      endDate: "08/2017",
      highlights: [
        "Updated metro fiber schematics and sized, placed, spliced, and tested copper and fiber cable.",
      ],
    },
    {
      id: "exp-astound",
      title: "Broadband Technician IV",
      company: "Astound Broadband",
      startDate: "08/2004",
      endDate: "05/2013",
      highlights: [
        "Repaired data, video, telephony, and security systems on site.",
        "Trained coworkers to use RF signal meters to diagnose and isolate service faults.",
      ],
    },
    {
      id: "exp-rcn-system",
      title: "System Technician",
      company: "RCN",
      startDate: "09/2000",
      endDate: "08/2004",
      highlights: [
        "Maintained outside plant, traced signal delivery faults from the headend to the field, and updated as-built drawings.",
      ],
    },
    {
      id: "exp-rcn-transport",
      title: "Data Transport Technician",
      company: "RCN",
      startDate: "09/2000",
      endDate: "08/2004",
      highlights: [
        "Installed, maintained, and repaired cable modem termination systems in the greater Boston area.",
      ],
    },
  ],
  skills: [
    {
      id: "infrastructure",
      name: "Routing & Switching",
      skills: [
        "Arista EOS",
        "Cisco",
        "Juniper Junos",
        "BGP",
        "OSPF",
        "ECMP",
        "LLDP",
        "LACP/EtherChannel",
        "STP",
        "IPv4/IPv6",
        "DHCP/DNS",
        "Firewalls & VPNs",
      ],
    },
    {
      id: "ai-networking",
      name: "Datacenter Networking & Physical Layer",
      skills: [
        "RoCE/RDMA",
        "Fabric Deployment",
        "Circuit Audits",
        "Optical Transport",
        "Fiber Splicing",
        "QSFP Optics",
        "Serial Console",
      ],
    },
    {
      id: "automation",
      name: "Automation & Data",
      skills: [
        "Python",
        "Bash",
        "SQL",
        "CI/CD",
        "Zero-Touch Provisioning",
        "React",
        "GraphQL",
        "AI Workflow Automation",
      ],
    },
    {
      id: "systems",
      name: "Systems",
      skills: ["Linux", "VMware ESXi", "Proxmox/LXC", "Windows Server", "Active Directory"],
    },
    {
      id: "procedures",
      name: "Deployment & Enablement",
      skills: [
        "Project Coordination",
        "Bills of Materials",
        "Statements of Work",
        "Technical Documentation",
        "Technical Training",
      ],
    },
  ],
  certifications: [
    {
      id: "cert-security-plus",
      name: "Security+",
      issuer: "CompTIA",
      date: "12/2026",
      status: "active",
    },
    {
      id: "cert-ccna",
      name: "CCNA",
      issuer: "Cisco",
      date: "12/2025",
      expires: "12/2028",
      status: "active",
    },
  ],
  projects: [],
};
