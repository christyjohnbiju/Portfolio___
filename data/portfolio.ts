export const portfolio = {
  name: "Christy John Biju",
  title: "AI & Full Stack Developer",
  tagline:
    "Building thoughtful digital products at the intersection of intelligent systems, modern web engineering, and real-world problem solving.",
  summary:
    "I design and ship practical software experiences that blend AI, cloud-ready web stacks, and strong product thinking. My work spans intelligent healthcare solutions, IoT-backed platforms, and developer-focused web applications with a focus on reliability, usability, and impact.",
  education:
    "Engineering student with a strong focus on artificial intelligence, full stack development, and technical leadership through communities, hackathons, and student organizations.",
  leadership:
    "Active in leadership roles across IEEE and the Google Developer Groups ecosystem, contributing to collaborative learning, technical events, and hands-on innovation programs.",
  email: "christyjb2003@gmail.com",
  github: "https://github.com/christyjohnbiju",
  linkedin: "https://www.linkedin.com/in/christy-john-biju-906433240",
  resumePath: "/Christy-John-Biju-Resume.pdf",
};

export const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C", "SQL"],
  },
  {
    title: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "HTML5", "Responsive UI"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Firebase", "MongoDB"],
  },
  {
    title: "AI/ML",
    items: ["Computer Vision", "Deep Learning", "TensorFlow", "OpenCV", "Model Evaluation"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "Figma", "Postman", "Vercel"],
  },
];

export const projects = [
  {
    title: "Snacker",
    description:
      "An IoT-connected food ordering and delivery platform that bridges physical devices and a modern web dashboard for streamlined customer interactions.",
    stack: ["IoT", "Next.js", "Node.js", "Realtime Data"],
    github: "https://github.com/christyjohnbiju",
    demo: "#",
  },
  {
    title: "RetinoNet",
    description:
      "An AI-powered diabetic retinopathy detection system built to assist early screening workflows through image-based prediction and structured insights.",
    stack: ["Python", "Deep Learning", "Computer Vision", "Healthcare AI"],
    github: "https://github.com/christyjohnbiju",
    demo: "#",
  },
  {
    title: "PPE Detection System",
    description:
      "A safety-focused computer vision solution that identifies personal protective equipment compliance in workplace environments in near real time.",
    stack: ["OpenCV", "Deep Learning", "Object Detection", "Python"],
    github: "https://github.com/christyjohnbiju",
    demo: "#",
  },
];

export const experiences = [
  {
    title: "IEEE Contributor",
    organization: "IEEE",
    period: "Leadership & Technical Community",
    description:
      "Supported technical initiatives, student engagement, and collaborative event execution while helping cultivate a stronger innovation culture.",
  },
  {
    title: "GDG Lead",
    organization: "Google Developer Groups",
    period: "Community Leadership",
    description:
      "Led developer-focused sessions and community activities that encouraged practical learning, mentorship, and experimentation with emerging technologies.",
  },
  {
    title: "Hackathon Builder",
    organization: "Hackathons & Innovation Programs",
    period: "Problem Solving in Motion",
    description:
      "Built fast-moving prototypes under pressure, translating ideas into working demos across AI, web, and IoT problem spaces.",
  },
];

export const contactLinks = [
  { label: "Email", value: portfolio.email, href: `mailto:${portfolio.email}` },
  { label: "GitHub", value: "github.com/christyjohnbiju", href: portfolio.github },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/christy-john-biju-906433240",
    href: portfolio.linkedin,
  },
];
