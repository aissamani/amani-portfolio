import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Layers,
  Cpu,
  BarChart3,
  Calendar,
  Sparkles,
  Server,
  LayoutDashboard,
  Play
} from "lucide-react";

// Supply Chain BI Screenshots
import d1Img from "../assets/D1.png";
import d2Img from "../assets/D2.png";
import biImg from "../assets/bi.png";

// CampusTwin 3D Simulation Screenshots
import msImg from "../assets/ms.png";
import dmsImg from "../assets/DMS.png";
import smsImg from "../assets/SMS.png";

// Edu+ UI/UX Flagship Screenshot
import eduImg from "../assets/edu.jpg";

// AI Visualizer Screenshot
import minmaxImg from "../assets/minmax.png";

export const projectsData = [
  {
    id: "supply-chain-control-tower",
    number: "01",
    category: "Business Intelligence & Data Engineering",
    title: "Global Supply Chain & Logistics Control Tower",
    shortDescription:
      "An end-to-end Business Intelligence platform processing 180,500+ global shipment records into a MySQL Star Schema via an automated Python ETL pipeline, visualized through a 10-widget interactive Apache Superset dashboard to pinpoint SLA bottlenecks and freight spend inefficiencies.",
    tags: ["Python (Pandas)", "MySQL 8.0", "Star Schema", "Apache Superset", "Docker", "SQL Optimization"],
    img: d1Img,
    github: "https://github.com/aissamani/logistics-analysis",
    demo: null,
    badgeColor: "text-cyan-400 border-cyan-400/30 bg-cyan-400/10",
    activeTabStyle: "bg-cyan-400 text-gray-950 shadow-lg",
    metrics: [
      { label: "Records Processed", value: "180,519", detail: "International shipment logs" },
      { label: "Global OTIF Rate", value: "42.72%", detail: "Exposed SLA delivery gap" },
      { label: "Superset Tabs", value: "3 Tabs", detail: "10 interactive OLAP widgets" },
      { label: "Query Latency", value: "< 1 sec", detail: "Pre-aggregated SQL views" }
    ],
    dashboardTabs: [
      {
        id: "exec",
        name: "Tab 1: Executive Overview",
        image: d1Img,
        summary:
          "High-level command view tracking total shipment volume (180,519 orders), global 42.72% OTIF compliance, monthly revenue & freight spend trends, and overall SLA performance."
      },
      {
        id: "carrier",
        name: "Tab 2: Carrier SLA Scorecard",
        image: d2Img,
        summary:
          "Compares Standard Class, Second Class, First Class, and Same Day shipping tiers—highlighting how expedited 0–1 day tiers drive the highest SLA failure rates while Standard Class absorbs the majority of freight spend."
      },
      {
        id: "geo",
        name: "Tab 3: Geospatial Bottlenecks",
        image: biImg,
        summary:
          "Interactive geospatial maps, sunburst hierarchies, and delay-vs-volume bubble charts isolating high-risk origin hubs and international routing corridors."
      }
    ],
    caseStudy: {
      context:
        "Global supply chains generate hundreds of thousands of transactional shipment logs containing carrier schedules, product categories, order values, and international routing coordinates. In raw form, this operational data lives in flat, unnormalized CSV exports plagued by inconsistent date formats, missing geospatial coordinates, character-encoding conflicts, and zero pre-calculated logistics KPIs. Without an analytical data warehouse, operations managers cannot quickly answer critical questions: Which shipping tiers miss their Service Level Agreements (SLAs)? Which countries drive the highest late-delivery risk? Where is freight budget being spent without proportional on-time performance?",
      architecture: [
        {
          title: "Container Infrastructure",
          detail: "Docker & Docker Compose with isolated bridge networking between the MySQL database and Apache Superset BI layers."
        },
        {
          title: "Data Warehouse (MySQL 8.0)",
          detail: "InnoDB storage engine with enforced Primary/Foreign Keys and indexing across a 4-table Kimball Star Schema (supply_chain_dw)."
        },
        {
          title: "ETL & Feature Engineering",
          detail: "Python 3, Pandas, SQLAlchemy, and PyMySQL with defensive column mapping, latin1 encoding recovery, and ACID chunked loading (chunksize=10000)."
        },
        {
          title: "Semantic & OLAP Layer",
          detail: "Pre-aggregated MySQL analytical views (vw_monthly_trends, vw_carrier_performance, vw_route_risk) powering 10 interactive Superset visualizations across 3 tabs."
        }
      ],
      methodology: [
        "Dimensional Modeling (Kimball Star Schema): Designed a 4-table warehouse (supply_chain_dw) at the atomic grain of one row per shipped order item. Separated high-volume numerical measures (fact_shipments) from three descriptive lookup dimensions (dim_carriers, dim_locations, dim_products), utilizing dim_locations as a role-playing dimension for origin and destination routing.",
        "Automated Python ETL Pipeline (etl_pipeline.py): Built a defensive, case-insensitive column mapper (get_col) and handled latin1 character encoding to safely ingest 180,519 international shipment records. Deduplicated dimension entities, stripped missing coordinates, and reconstructed true SQL DATETIME timestamps from raw day-count offsets.",
        "KPI Feature Engineering: Engineered three core logistics metrics—delay_days (actual vs. scheduled transit variance), otif_flag (binary On-Time In-Full compliance indicator), and shipping_cost (modeled at 8% of order item value).",
        "Query Optimization & Interactive Control Tower: Built three MySQL analytical views to push heavy GROUP BY and JOIN aggregations down to the database engine, ensuring sub-second rendering across Executive Overview, Carrier SLA Scorecard, and Geospatial Bottlenecks."
      ],
      results: [
        "42.72% Global OTIF Rate: Across ~181,000 processed shipments, fewer than half met strict On-Time In-Full SLA criteria, exposing a substantial delivery reliability gap.",
        "Expedited Tier Bottlenecks: First Class and Same Day shipping modes exhibited the highest SLA failure rates due to tight 0-to-1-day contractual windows, whereas Standard Class absorbed the largest share of freight spend and volume.",
        "Geographic Risk Concentration: Multi-dimensional bubble and sunburst drill-downs isolated high-delay, high-risk origin hubs, enabling targeted route intervention rather than blanket carrier changes.",
        "Sub-Second OLAP Performance: Pre-aggregated SQL views eliminated live 180k-row scans during dashboard filtering, allowing instant slicing by reporting month, carrier mode, and origin country."
      ],
      takeaways: [
        "Clean Architecture Drives BI Speed: Investing time upfront in a Star Schema and database-level views prevents dashboard latency and eliminates duplicate-counting bugs.",
        "Data Quality Guards Prevent Silent Failures: Enforcing schema-level Foreign Keys alongside Python-level null/duplicate checks catches corrupt coordinates and encoding errors before they distort executive KPIs.",
        "Containerization Ensures Reproducibility: Packaging MySQL and Apache Superset inside Docker allows the entire warehouse and dashboard stack to be exported (schema.sql + Superset YAML) and spun up cleanly on any machine."
      ]
    }
  },
  {
    id: "campustwin-3d-simulation",
    number: "02",
    category: "Operations Research & 3D WebGL Digital Twin",
    title: "CampusTwin 3D: Hybrid Discrete-Event Simulation & Real-Time WebGL Digital Twin",
    shortDescription:
      "An end-to-end stochastic simulation and zero-backend 3D WebGL digital twin of a 23-zone university faculty campus. Engineered from first principles in Python (custom Park–Miller PRNG, SimPy, RK4 CO₂ ODE, Petri nets, and queueing networks) and rendered in real time at 60 FPS with Three.js and Chart.js across 120 Monte Carlo experimental runs.",
    tags: ["Discrete-Event Simulation", "Python / SimPy", "Three.js / WebGL", "Operations Research", "Mathematical Modeling"],
    img: msImg,
    github: "https://github.com/aissamani/faculty-campus-simulation",
    demo: "https://aissamani.github.io/faculty-campus-simulation/web/",
    badgeColor: "text-purple-300 border-purple-400/30 bg-purple-400/10",
    activeTabStyle: "bg-purple-500 text-white shadow-lg",
    metrics: [
      { label: "Lunch Queue Delay", value: "-58.5%", detail: "Cut from 12.45 min to 5.17 min" },
      { label: "Classroom Peak CO₂", value: "1000 ppm", detail: "100% ASHRAE compliant (-54.4%)" },
      { label: "Lab Rejections", value: "-29.0%", detail: "Zero capital cost schedule shift" },
      { label: "Trace Compression", value: "40× Smaller", detail: "2.5 MB JSON at 60 FPS WebGL" }
    ],
    dashboardTabs: [
      {
        id: "twin3d",
        name: "View 1: 3D Campus WebGL Twin",
        image: msImg,
        summary:
          "Procedural 23-zone Three.js campus model with Dijkstra hallway pathfinding, instanced student/faculty agents, camera presets, first-person navigation, and CO₂ thermal overlays."
      },
      {
        id: "realtime",
        name: "View 2: Real-Time Analytics Dashboard",
        image: dmsImg,
        summary:
          "Synchronized Chart.js live telemetry dashboard tracking classroom CO₂ concentration curves, cafeteria queue lengths, lab utilization, and occupancy across the 630-minute academic day."
      },
      {
        id: "scenarios",
        name: "View 3: What-If Scenario Explorer",
        image: smsImg,
        summary:
          "Interactive scenario switcher comparing Baseline operations against 5 policy interventions (4th cafeteria counter, smart ASHRAE ventilation, staggered lab blocks, and +20% enrollment surge)."
      }
    ],
    caseStudy: {
      context:
        "Modern university campuses operate as complex socio-technical systems where sudden morning and lunch arrival waves collide with rigid academic timetables, shared laboratories, cafeteria counters, and indoor air-quality limits. The goal of this project was to design, mathematically verify, and visualize a complete campus digital twin capable of testing operational policies without disrupting real campus activity.",
      objectives: [
        "Build a Reproducible Stochastic Engine from Scratch: Implement a custom Park–Miller Linear Congruential Generator (LCG) and exact analytical variate transforms without relying on black-box random libraries.",
        "Cross-Validate Across Six Mathematical Paradigms: Benchmark discrete-event simulation outputs against closed-form analytical models (empirical MLE/GoF, NHPP arrival integrals, ergodic Markov chains, M/M/c / M/M/1/K / Erlang B queues, isomorphic SPN/CTMC Petri nets, and indoor CO₂ ODEs).",
        "Evaluate Operational What-If Scenarios: Quantify bottlenecks across 6 scenarios and 20 independent Monte Carlo replications (120 runs) using Welch's method and Student-t 95% confidence intervals.",
        "Deploy a Zero-Backend 3D Interactive Experience: Compress multi-agent trajectories into lightweight JSON keyframes for real-time 3D WebGL and Chart.js exploration directly in the browser."
      ],
      architecture: [
        {
          title: "1.0 Stochastic Foundation & PRNG (sim/rng.py)",
          detail: "Park–Miller multiplicative LCG (a = 16807, m = 2³¹ − 1) with Schrage overflow protection, Exponential/Box–Muller/Truncated Normal variates, validated via χ², K–S vs. Mersenne Twister, and runs tests (p > 0.56)."
        },
        {
          title: "2.0 Core Discrete-Event Campus Model (sim/model.py, sim/fsm.py)",
          detail: "Deterministic RoomFSM & LabComputerFSM, piecewise NHPP arrivals via thinning, 6-session academic timetable across 12 cohorts (G01–G12), 5-state DTMC routing, M/M/c & Erlang-B queues, and RK4 CO₂ mass-balance ODE."
        },
        {
          title: "3.0 Analytical Verification & Solvers (analysis/*.py)",
          detail: "Empirical MLE/GoF diagnostics, DTMC stationary distribution (π*P = π*), Place/Transition Petri net P-invariants & isomorphic CTMC solver, and Exact vs. RK4 vs. Euler CO₂ solver (6.00 × 10⁻⁴ ppm max error)."
        },
        {
          title: "4.0 Monte Carlo QA & 3D WebGL Twin (sim/export_trace.py, web/)",
          detail: "120-run batch suite (6 × 20 replications), 28 automated verification tests, sparse keyframe JSON encoder (~2.5 MB per scenario), procedural 23-zone Three.js campus, Dijkstra hallway routing, and Chart.js HUD."
        }
      ],
      gantt: [
        { phase: "1. PRNG & Variate Validation", weeks: [1, 0, 0, 0, 0, 0] },
        { phase: "2. SimPy Engine & FSM Modeling", weeks: [1, 1, 0, 0, 0, 0] },
        { phase: "3. Analytical Math, Petri Nets & ODEs", weeks: [0, 1, 1, 0, 0, 0] },
        { phase: "4. 120-Run Experiments & Unit Tests", weeks: [0, 0, 1, 1, 0, 0] },
        { phase: "5. Trace Compression & 3D Three.js Twin", weeks: [0, 0, 0, 1, 1, 0] },
        { phase: "6. Chart.js HUD, GitHub Pages & Report", weeks: [0, 0, 0, 0, 1, 1] }
      ],
      resources: [
        "Human & Role Allocation: Solo Systems & Simulation Engineer responsible for mathematical formulation, stochastic engine architecture, automated QA, 3D WebGL graphics programming, and a 22+ page LaTeX monograph.",
        "Compute & Execution Environment: Python 3.12 runtime executing 120 full-day (630 min) discrete-event replications and 28 automated verification tests in under 20 seconds.",
        "Hosting & Delivery Infrastructure: Zero-cost static cloud hosting via GitHub Pages serving compressed 2.5 MB JSON trace artifacts directly to browsers with zero server overhead."
      ],
      methodology: [
        "Zero Black-Box Randomness: Every stochastic event—from NHPP arrival thinning to Box–Muller teacher stay durations—is driven by a custom Park–Miller LCG validated against Python's Mersenne Twister.",
        "Hybrid Discrete-Continuous Coupling: Coupled discrete SimPy agent events with a 1-minute RK4 numerical solver tracking indoor CO₂ concentration across 23 campus zones.",
        "40× Trace Compression: Recorded sparse location-change keyframes only upon room transitions, shrinking each full-day 2,381-agent trace from >100 MB to ~2.5 MB for 60 FPS WebGL playback.",
        "3-Way Cross-Validation: Verified exact conservation of student flow (2,301 arrivals = 2,301 accounted), 5-student deterministic hand traces (10⁻⁹ min precision), and an independent 11-state CTMC solver."
      ],
      results: [
        "58.5% Reduction in Lunch Queue Delays: Adding a single temporary 4th cafeteria counter during peak lunch hours (11:30–13:30) cuts mean student waiting time from 12.45 min down to 5.17 min and prevents queue blowup under a +20% enrollment surge (which otherwise spikes waits to 27.63 min).",
        "100% ASHRAE Indoor Air-Quality Compliance: Occupancy-triggered smart ventilation (Q_min = 1241.27 m³/h) caps peak classroom CO₂ strictly at 1000.0 ppm (down 54.4% from the 2192.6 ppm baseline peak).",
        "29.0% Drop in Lab Rejections at Zero Capital Cost: Staggering practical laboratory timetables lowers peak workstation rejection rates from 20.76% to 14.74% without purchasing additional computers.",
        "Production-Ready Interactive Twin: Delivered a publicly accessible 60 FPS 3D campus explorer and synchronized analytics dashboard backed by a 22+ page peer-reviewed style technical monograph."
      ],
      takeaways: [
        "Cross-validating stochastic simulations against closed-form queueing models and Petri nets catches subtle synchronization issues early.",
        "Sparse state-change keyframe compression makes rich 3D multi-agent visualization possible on static hosting with zero backend infrastructure.",
        "Data-driven timetable staggering can resolve severe resource bottlenecks without hardware capital expenditure."
      ]
    }
  },
  {
    id: "edu-plus-platform",
    number: "03",
    category: "Flagship UI/UX Product Design & Full Video Case Study",
    title: "Edu+ — Unified Student Learning & Career Readiness Platform",
    shortDescription:
      "My largest end-to-end UI/UX product design project, complete with a full video presentation. Designed a cohesive multi-role learning management and career mentorship ecosystem connecting students, instructors, and recruiters through intuitive workflows and a modular design system.",
    tags: ["UI/UX Design", "Design System", "Figma Prototyping", "User Research", "Video Case Study", "LMS Architecture"],
    img: eduImg,
    github: null,
    demo: "https://www.behance.net/gallery/238981947/EduStu-dent-Learning-Career-Platform",
    demoLabel: "Watch Video & Behance Case",
    badgeColor: "text-pink-400 border-pink-400/30 bg-pink-400/10",
    metrics: [
      { label: "Project Scope", value: "End-to-End", detail: "Research, flows, UI & video" },
      { label: "Core Modules", value: "LMS + Career", detail: "Courses, mentoring & job hub" },
      { label: "Design System", value: "Tokenized", detail: "Reusable Figma components" },
      { label: "Presentation", value: "Full Video", detail: "Complete interactive walkthrough" }
    ],
    caseStudy: {
      context:
        "University students often juggle fragmented tools: one portal for lecture slides, separate chat apps for study groups, and disconnected job boards when searching for internships. Edu+ was designed to unify academic learning, peer collaboration, and career readiness into a single calm, structured digital workspace.",
      objectives: [
        "Eliminate Tool Fragmentation: Combine course tracking, assignment deadlines, mentorship booking, and internship discovery inside one coherent navigation architecture.",
        "Design a Scalable Component Library: Build a modular Figma design system with consistent typography, accessible color contrast, and responsive card patterns.",
        "Produce a Complete Visual & Video Narrative: Document the user journey, wireframes, high-fidelity screens, and interactive prototype transitions in a full video presentation."
      ],
      architecture: [
        {
          title: "1. Discovery & Information Architecture",
          detail: "Mapped student and mentor user journeys, organizing complex academic and career features into clear, low-friction navigation hubs."
        },
        {
          title: "2. Modular Figma Design System",
          detail: "Created reusable UI tokens, progress indicators, course cards, calendar widgets, and responsive layout grids for visual consistency."
        },
        {
          title: "3. Student Learning & Progress Dashboard",
          detail: "Designed personalized study trackers, interactive module views, and deadline alerts that keep learners focused without clutter."
        },
        {
          title: "4. Career Bridge & Video Walkthrough",
          detail: "Integrated skill-matched internship recommendations and produced a full motion/video case study demonstrating every user flow."
        }
      ],
      methodology: [
        "User-Centered Flow Mapping: Structured primary student tasks (resuming a lesson, submitting coursework, booking a mentor session) to require minimal clicks from the home dashboard.",
        "Visual Hierarchy & Calm UI: Balanced clear typographic hierarchy with soft card elevation and purposeful accent colors so dense academic information remains easy to scan.",
        "Interactive Prototyping & Video Production: Linked high-fidelity screens into an end-to-end interactive prototype and recorded a comprehensive video walkthrough showcasing the platform experience."
      ],
      results: [
        "Delivered my most comprehensive UI/UX product case study to date, spanning UX strategy, full-scale interface design, and a complete video presentation on Behance.",
        "Created an extensible component system adaptable across web and mobile student portals."
      ],
      takeaways: [
        "Great educational interfaces reduce cognitive load—clear visual hierarchy helps students focus on learning rather than navigating menus.",
        "Presenting UI/UX work through a structured video walkthrough communicates micro-interactions and user flows far better than static screens alone."
      ]
    }
  },
  {
    id: "ai-decision-visualizer",
    number: "04",
    category: "Artificial Intelligence & Interactive Algorithms",
    title: "AI Decision Algorithms Visualizer",
    shortDescription:
      "Built an interactive simulation to visualize how AI agents explore state spaces and find optimal paths, implementing core search and adversarial decision algorithms including A* (A-Star), Breadth-First Search (BFS), and Minimax in real time.",
    tags: ["React.js", "Algorithms", "A* & BFS", "Minimax", "Python"],
    img: minmaxImg,
    github: "https://github.com/aissamani/my-website",
    demo: "https://my-website-three-cyan.vercel.app/",
    badgeColor: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
    metrics: [
      { label: "Pathfinding", value: "A* & BFS", detail: "Heuristic vs. blind exploration" },
      { label: "Game Theory", value: "Minimax", detail: "Adversarial decision tree search" },
      { label: "Visualization", value: "Real-Time", detail: "Step-by-step frontier trace" },
      { label: "Deployment", value: "Vercel", detail: "Interactive browser sandbox" }
    ],
    caseStudy: {
      context:
        "Graph search and adversarial decision algorithms form the backbone of classical AI, yet static textbook diagrams make it hard to build intuition for how heuristic functions, priority frontiers, and game trees behave under dynamic obstacles.",
      architecture: [
        {
          title: "Interactive State-Space Grid",
          detail: "React-based environment letting users place walls, reposition start/goal targets, and control simulation playback speed."
        },
        {
          title: "Modular Search & Adversarial Solvers",
          detail: "Clean implementations of Breadth-First Search (BFS), A* (Manhattan/Euclidean heuristics), and Minimax game-tree evaluation."
        }
      ],
      methodology: [
        "Decoupled algorithm trace recording from UI frame rendering so every visited node, open frontier cell, and optimal path backtrack animates smoothly.",
        "Benchmarked uninformed search (BFS) against heuristic-guided search (A*) on identical obstacle maps to demonstrate node-expansion savings."
      ],
      results: [
        "Clear visual contrast showing how A* dramatically reduces explored states compared to Breadth-First Search while guaranteeing path optimality.",
        "Deployed publicly on Vercel for instant interactive testing in any browser."
      ],
      takeaways: [
        "Separating simulation trace generation from visual rendering keeps algorithm sandboxes smooth and deterministic."
      ]
    }
  }
];

/* =========================================================
   DEDICATED FULL-SCREEN CASE STUDY PAGE
   ========================================================= */
export function ProjectCaseStudyPage({ project, onBack, onSwitchProject }) {
  const [selectedDashTab, setSelectedDashTab] = useState(0);

  useEffect(() => {
    setSelectedDashTab(0);
  }, [project.id]);

  const currentIdx = projectsData.findIndex((p) => p.id === project.id);
  const nextProject = projectsData[(currentIdx + 1) % projectsData.length];

  const activeDashboard = project.dashboardTabs
    ? project.dashboardTabs[selectedDashTab] || project.dashboardTabs[0]
    : null;

  return (
    <div className="min-h-screen w-full bg-white text-gray-900">
      {/* Top Sticky Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-sm font-bold text-gray-700 hover:text-purple-600 transition"
          >
            <ArrowLeft size={18} /> Back to My Projects
          </button>

          <div className="flex items-center gap-3">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-purple-600 text-white text-xs sm:text-sm font-semibold hover:bg-purple-700 transition shadow-md"
              >
                {project.id === "edu-plus-platform" ? <Play size={15} fill="currentColor" /> : <ExternalLink size={15} />}
                {project.demoLabel || "Launch Live Demo"}
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-900 text-white text-xs sm:text-sm font-semibold hover:bg-gray-700 transition"
              >
                <Github size={15} /> Source Code
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Dark Hero Header */}
      <section className="w-full bg-[#07080C] text-white py-16 md:py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <span className={`inline-block px-3.5 py-1 rounded-full font-mono-code text-xs font-bold uppercase tracking-widest border mb-5 ${project.badgeColor}`}>
            Project {project.number} • {project.category}
          </span>

          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight max-w-5xl mb-6">
            {project.title}
          </h1>

          <p className="text-base sm:text-xl text-gray-300 leading-relaxed max-w-4xl mb-8">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-2.5 mb-12">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="px-3.5 py-1.5 rounded-full bg-white/10 text-gray-200 border border-white/15 text-xs font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Interactive Multi-Tab Visual Explorer OR Single Hero Frame */}
          {project.dashboardTabs && activeDashboard ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2.5">
                  {project.dashboardTabs.map((tab, idx) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedDashTab(idx)}
                      className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                        selectedDashTab === idx
                          ? project.activeTabStyle || "bg-purple-500 text-white shadow-lg"
                          : "bg-white/10 text-gray-300 hover:bg-white/20"
                      }`}
                    >
                      <LayoutDashboard size={14} /> {tab.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-gray-900">
                <div className="h-9 bg-gray-800/90 flex items-center justify-between px-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="font-mono-code text-xs text-gray-300">{activeDashboard.name}</span>
                </div>
                <img
                  src={activeDashboard.image}
                  alt={activeDashboard.name}
                  className="w-full max-h-[600px] object-contain bg-[#0D1017]"
                />
                <div className="p-5 bg-gray-900/95 border-t border-white/10 text-sm text-gray-300 leading-relaxed">
                  <strong className="text-white">{activeDashboard.name}:</strong> {activeDashboard.summary}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl overflow-hidden border border-white/15 shadow-2xl bg-gray-900">
              <div className="h-9 bg-gray-800/90 flex items-center gap-2 px-5 border-b border-white/10">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <img
                src={project.img}
                alt={project.title}
                className="w-full max-h-[600px] object-cover"
              />
            </div>
          )}
        </div>
      </section>

      {/* Key Metrics Bar */}
      <section className="w-full bg-gray-50 border-b border-gray-200 py-10 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {project.metrics.map((m, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-sm">
              <div className="text-xs font-bold uppercase tracking-wider text-gray-400">{m.label}</div>
              <div className="font-display text-3xl font-extrabold text-gray-900 mt-1">{m.value}</div>
              <div className="text-xs text-gray-500 mt-1">{m.detail}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Case Study Body */}
      <article className="max-w-7xl mx-auto px-6 md:px-12 py-16 space-y-16">
        {/* 1. Context */}
        <section className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-extrabold text-gray-900 flex items-center gap-2.5">
              <Layers size={22} className="text-purple-600" /> 1. Context & Problem
            </h2>
            <p className="text-sm text-gray-500 mt-1">Why this project was created</p>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">{project.caseStudy.context}</p>
            {project.caseStudy.objectives && (
              <ul className="space-y-2.5 pt-2">
                {project.caseStudy.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700">
                    <span className="mt-1 w-5 h-5 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <hr className="border-gray-200" />

        {/* 2. Architecture */}
        <section>
          <div className="mb-8">
            <h2 className="font-display text-2xl font-extrabold text-gray-900 flex items-center gap-2.5">
              <Cpu size={22} className="text-purple-600" /> 2. System Architecture & Structure
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {project.caseStudy.architecture.map((item, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-50 border border-gray-200/80">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Optional Gantt Timeline + Resources */}
        {project.caseStudy.gantt && (
          <>
            <hr className="border-gray-200" />
            <section>
              <div className="mb-6">
                <h2 className="font-display text-2xl font-extrabold text-gray-900 flex items-center gap-2.5">
                  <Calendar size={22} className="text-purple-600" /> 3. Execution Gantt Timeline & Resources
                </h2>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-sm mb-8">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-gray-900 text-white">
                      <th className="py-3.5 px-5 font-bold">Phase / Work Package</th>
                      {["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"].map((w) => (
                        <th key={w} className="py-3.5 px-3 text-center font-semibold w-24">
                          {w}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {project.caseStudy.gantt.map((row, i) => (
                      <tr key={i} className="border-b border-gray-100 last:border-none bg-white">
                        <td className="py-3.5 px-5 font-semibold text-gray-800">{row.phase}</td>
                        {row.weeks.map((active, wIdx) => (
                          <td key={wIdx} className="py-3.5 px-3">
                            <div
                              className={`h-5 rounded-md ${
                                active
                                  ? "bg-gradient-to-r from-purple-600 to-pink-500 shadow-sm"
                                  : "bg-gray-100"
                              }`}
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {project.caseStudy.resources && (
                <div className="grid md:grid-cols-3 gap-5">
                  {project.caseStudy.resources.map((res, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-purple-50/60 border border-purple-100 flex items-start gap-3">
                      <Server size={18} className="text-purple-600 shrink-0 mt-1" />
                      <p className="text-sm text-gray-700 leading-relaxed">{res}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        <hr className="border-gray-200" />

        {/* Approach */}
        <section className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-extrabold text-gray-900 flex items-center gap-2.5">
              <Sparkles size={22} className="text-purple-600" /> Methodology & Approach
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4">
            {project.caseStudy.methodology.map((step, i) => (
              <div key={i} className="p-5 rounded-2xl border border-gray-200 bg-white flex items-start gap-4">
                <span className="w-7 h-7 rounded-full bg-gray-900 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-gray-700 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-gray-200" />

        {/* Key Results */}
        <section>
          <div className="mb-8">
            <h2 className="font-display text-2xl font-extrabold text-gray-900 flex items-center gap-2.5">
              <BarChart3 size={22} className="text-emerald-600" /> Key Results & Outcomes
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-5">
            {project.caseStudy.results.map((res, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex items-start gap-3.5"
              >
                <CheckCircle2 size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-gray-800 leading-relaxed font-medium">{res}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Takeaways */}
        <section className="p-8 md:p-10 rounded-3xl bg-[#07080C] text-white">
          <h2 className="font-display text-xl font-bold mb-4">Key Takeaways</h2>
          <ul className="space-y-3 text-gray-300">
            {project.caseStudy.takeaways.map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="text-purple-400 font-bold">→</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Bottom Switch Project */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200">
          <button
            onClick={onBack}
            className="text-sm font-bold text-gray-600 hover:text-gray-900 flex items-center gap-2"
          >
            <ArrowLeft size={16} /> Back to My Projects
          </button>

          <button
            onClick={() => onSwitchProject(nextProject.id)}
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-gray-900 text-white text-sm font-semibold hover:bg-purple-600 transition"
          >
            Next Project: {nextProject.title.split("—")[0].split(":")[0]} <ArrowRight size={16} />
          </button>
        </div>
      </article>
    </div>
  );
}

/* =========================================================
   MAIN HOME SECTION: MY PROJECTS (SUBTLE GLASS FINISH)
   ========================================================= */
export default function Projects({ onOpenProject }) {
  return (
    <section id="projects" className="w-full bg-[#07080C] text-white py-28 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6"
        >
          <div>
            <span className="font-mono-code text-xs font-bold uppercase tracking-widest text-purple-400">
              Engineering, Simulation & Flagship Product Design
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold mt-2 tracking-tight">
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Projects</span>
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm sm:text-base">
            Open any project to explore its full architecture, multi-tab dashboards, simulation metrics, and video walkthroughs.
          </p>
        </motion.div>

        {/* Projects Stack */}
        <div className="space-y-14">
          {projectsData.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="group relative rounded-3xl bg-[#0E111A] border border-white/10 hover:border-white/20 p-6 sm:p-10 lg:p-12 transition-colors duration-500 overflow-hidden"
            >
              {/* Subtle Glass Edge Glint */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.025] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />

              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                {/* Visual Preview (7 Cols) */}
                <div
                  onClick={() => onOpenProject(project.id)}
                  className="lg:col-span-7 cursor-pointer relative rounded-2xl overflow-hidden border border-white/10 bg-gray-900 shadow-2xl"
                >
                  <div className="h-8 bg-gray-800/90 flex items-center justify-between px-4">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    </div>
                    <span className="font-mono-code text-[11px] text-gray-400 group-hover:text-white transition">
                      View Full Project Details →
                    </span>
                  </div>
                  <div className="overflow-hidden">
                    <img
                      src={project.img}
                      alt={project.title}
                      className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-700"
                    />
                  </div>
                </div>

                {/* Details & Metrics (5 Cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className={`inline-block px-3 py-1 rounded-full font-mono-code text-xs font-bold uppercase tracking-wider border ${project.badgeColor}`}>
                      {project.number} • {project.category}
                    </span>
                    <h3
                      onClick={() => onOpenProject(project.id)}
                      className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-3 leading-snug cursor-pointer hover:text-purple-300 transition-colors"
                    >
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* Mini 2x2 KPI Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {project.metrics.slice(0, 2).map((m, idx) => (
                      <div key={idx} className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10">
                        <div className="font-display text-lg font-extrabold text-white">{m.value}</div>
                        <div className="text-[11px] text-gray-400">{m.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium rounded-full bg-white/[0.04] text-gray-300 border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      onClick={() => onOpenProject(project.id)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-gray-950 font-bold text-sm hover:bg-purple-400 hover:text-white transition-all shadow-lg"
                    >
                      Explore Project <ArrowRight size={16} />
                    </button>

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition"
                      >
                        {project.id === "edu-plus-platform" ? <Play size={15} fill="currentColor" /> : <ExternalLink size={16} />}
                        {project.demoLabel || "Live Demo"}
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-white/10 text-white text-sm font-semibold hover:bg-white/20 transition"
                      >
                        <Github size={16} /> Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}