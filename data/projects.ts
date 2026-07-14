export type Project = {
  slug: string; title: string; client: string; industry: string; objective: string;
  tools: string[]; duration: string; result: string; image: string; accent: string;
  overview: string; challenge: string; strategy: string[]; workflow: string[]; lessons: string[];
};

export const projects: Project[] = [
  {
    slug: "rovina-performance-ugc", title: "A 30-Day Product Story Built to Sell", client: "Rovina", industry: "Wellness / Ecommerce",
    objective: "Turn a complex supplement benefit into believable, thumb-stopping paid social creative.",
    tools: ["Veo", "Higgsfield", "Midjourney", "ElevenLabs", "CapCut"], duration: "52 sec", result: "Modular creative system built for rapid hook and CTA testing.",
    image: "/images/project-rovina.svg", accent: "from-red-500/30 via-fuchsia-500/10 to-transparent",
    overview: "A conversion-first AI UGC system combining grounded smartphone realism, controlled character continuity, product-accurate shots, and modular edits for paid social.",
    challenge: "The product story needed scientific credibility without feeling clinical, overproduced, or obviously AI-generated.",
    strategy: ["Translate benefits into everyday visual moments", "Use product-only CTA shots to protect authenticity", "Design interchangeable hooks, proof beats, and closes"],
    workflow: ["Audience and competitor research", "Script and shot architecture", "Character and product consistency system", "Image generation and selective animation", "Edit, sound, captions, and QC"],
    lessons: ["Simple scenes outperform visual overload", "Continuity is a conversion variable", "A strong CTA needs visual proof, not extra claims"]
  },
  {
    slug: "harrington-vsl-system", title: "Turning Product Fit Into a Visual Argument", client: "Harrington & Co.", industry: "Apparel / DTC",
    objective: "Make an understated cap feel like the obvious upgrade for an older male buyer.",
    tools: ["Kling", "Higgsfield", "ChatGPT", "Premiere Pro"], duration: "48 sec", result: "Repeatable VSL framework across multiple angles and personas.",
    image: "/images/project-harrington.svg", accent: "from-blue-500/30 via-cyan-500/10 to-transparent",
    overview: "A series of direct-response product stories built around fit, age, confidence, and real-world use rather than fashion jargon.",
    challenge: "The creative needed to show subtle product advantages while preserving a candid, ordinary, non-model aesthetic.",
    strategy: ["Make discomfort visible in close-up behavior", "Build a clear old-cap versus new-cap contrast", "Use repeated entryway and mirror motifs for recall"],
    workflow: ["Persona design", "Frame-accurate storyboards", "Product detail locking", "Image-to-video generation", "Performance edit variants"],
    lessons: ["Specific physical behavior creates believable pain", "Ordinary casting increases trust", "Recurring motifs make short ads feel cohesive"]
  },
  {
    slug: "katana-launch-creative", title: "Premium Product Energy Without a Studio", client: "Confidential Brand", industry: "Collectibles / Ecommerce",
    objective: "Create cinematic launch assets and conversion cuts around craftsmanship and scarcity.",
    tools: ["Runway", "Kling", "Flux", "After Effects"], duration: "30 sec", result: "Hero, feature, offer, and retargeting assets from one production system.",
    image: "/images/project-katana.svg", accent: "from-amber-500/30 via-orange-500/10 to-transparent",
    overview: "A flexible launch package using macro product imagery, controlled motion, and offer-focused pacing for paid and organic channels.",
    challenge: "Blade geometry, engravings, and product variants had to remain accurate across dramatic AI-generated scenes.",
    strategy: ["Lock product anatomy before adding motion", "Separate beauty shots from proof shots", "Create short variants from a shared asset library"],
    workflow: ["Reference audit", "Shot plan", "Product-consistent generation", "Motion tests", "Final edit and offer versions"],
    lessons: ["Product accuracy comes before spectacle", "Macro details create perceived value", "One asset system can support the full funnel"]
  },
  {
    slug: "yuri-social-series", title: "A Trustworthy Recurring AI Spokesperson", client: "Wellness Campaign", industry: "Health Education",
    objective: "Create a recognizable character-led format that can scale across weekly social content.",
    tools: ["Veo", "ElevenLabs", "Flux", "CapCut"], duration: "8-25 sec", result: "Consistent character, voice, environments, and repeatable educational formats.",
    image: "/images/project-yuri.svg", accent: "from-emerald-500/30 via-teal-500/10 to-transparent",
    overview: "A recurring fictional host system designed for trust, clarity, and fast production across educational short-form content.",
    challenge: "The character needed to remain visually and vocally consistent while performing varied demonstrations in multiple settings.",
    strategy: ["Create a strict identity and environment bible", "Keep gestures functional and easy to animate", "Write compact scripts around one visual takeaway"],
    workflow: ["Character specification", "Voice direction", "Frame matching", "Video generation", "Series-level QC"],
    lessons: ["A character bible saves generation cost", "Clear gestures beat complex choreography", "Series consistency compounds brand recognition"]
  }
];
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
