import type { Service, Testimonial, Stat, NavItem, Project } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Results", href: "#results" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const STATS: Stat[] = [
  { value: 500, suffix: "+", label: "Families Protected" },
  { value: 100, suffix: "%", label: "Independent Advice" },
  { value: 3, suffix: "", label: "Types of Insurance" },
  { value: 0, suffix: "$", label: "Consultation Fee" },
];

export const SERVICES: Service[] = [
  {
    id: "term-life",
    title: "Term Life Insurance",
    description:
      "Straightforward, affordable coverage that protects your family for the period they need it most â€” while your mortgage, dependents, and obligations are at their peak.",
    icon: "Shield",
    features: [
      "Coverage tailored to your income and debts",
      "10, 20, or 30-year terms available",
      "Convertible to permanent coverage",
      "Fast, simple application process",
    ],
  },
  {
    id: "permanent-life",
    title: "Permanent Life Insurance",
    description:
      "Lifetime protection that also builds cash value over time. A powerful tool for estate planning, tax-sheltered growth, and leaving a lasting legacy.",
    icon: "Landmark",
    features: [
      "Guaranteed lifelong coverage",
      "Tax-sheltered cash value growth",
      "Estate transfer planning",
      "Dividend and investment options",
    ],
  },
  {
    id: "critical-illness",
    title: "Critical Illness Insurance",
    description:
      "A lump-sum payment if you are diagnosed with a covered illness â€” giving you the financial freedom to focus on recovery without worrying about income.",
    icon: "Heart",
    features: [
      "Coverage for 25+ critical conditions",
      "Tax-free lump-sum benefit",
      "Return of premium option",
      "No restrictions on how funds are used",
    ],
  },
  {
    id: "family-protection",
    title: "Family Protection Planning",
    description:
      "A complete insurance strategy built around your family's real needs â€” so that if the unexpected happens, their lifestyle and future are never compromised.",
    icon: "Users",
    features: [
      "Needs analysis for your whole household",
      "Income replacement planning",
      "Children's coverage options",
      "Regular coverage reviews as life changes",
    ],
  },
  {
    id: "independent-advice",
    title: "100% Independent Advice",
    description:
      "Because Huroon is independent, he works for you â€” not for any single insurance company. That means honest recommendations from across the full market.",
    icon: "CheckCircle",
    features: [
      "Access to all major Canadian insurers",
      "No sales quotas or tied products",
      "Transparent explanation of all options",
      "Your best interest, always first",
    ],
  },
  {
    id: "free-consultation",
    title: "Free Consultation",
    description:
      "Not sure where to start? Book a no-obligation conversation. Huroon will review your current situation and give you a clear picture of what protection makes sense.",
    icon: "Calendar",
    features: [
      "No commitment required",
      "Honest, pressure-free conversation",
      "Clear explanation of your options",
      "Available evenings and weekends",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah M.",
    role: "Mother of two, Laval",
    content:
      "Huroon took the time to explain everything clearly. I finally understand what coverage my family actually needs and why. The whole process was pressure-free and he found us a much better policy than what we had.",
    rating: 5,
    avatar: "SM",
  },
  {
    id: "2",
    name: "Karim T.",
    role: "Small Business Owner",
    content:
      "I came in thinking insurance was all the same. Huroon showed me the difference between my options and helped me choose permanent coverage that also builds value. Excellent service.",
    rating: 5,
    avatar: "KT",
  },
  {
    id: "3",
    name: "Priya & Raj N.",
    role: "Young Family",
    content:
      "We were completely new to life insurance. Huroon was patient, honest, and never pushed us toward anything we didn't need. We left with a plan that fits our budget and protects our kids.",
    rating: 5,
    avatar: "PN",
  },
  {
    id: "4",
    name: "Michel B.",
    role: "Retiree",
    content:
      "Getting critical illness coverage was something I kept putting off. Huroon made it easy to understand, fast to apply, and the premium was much lower than I expected.",
    rating: 5,
    avatar: "MB",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "1",
    title: "Young Family, Fully Protected",
    category: "Term Life Insurance",
    description:
      "A couple with two young children had no life insurance despite a mortgage and a single income. They assumed it would be expensive.",
    result:
      "Comprehensive term coverage secured for both spouses at under $60/month combined.",
  },
  {
    id: "2",
    title: "Critical Illness â€” Right on Time",
    category: "Critical Illness Insurance",
    description:
      "A 42-year-old client added critical illness coverage during a routine review. Eight months later, he was diagnosed with a covered condition.",
    result:
      "Received a tax-free lump sum that covered his full recovery period without touching savings.",
  },
  {
    id: "3",
    title: "Switching to Permanent Coverage",
    category: "Permanent Life Insurance",
    description:
      "A client in her late 30s wanted lifelong protection and a way to build value outside her RRSP.",
    result:
      "Moved to a whole life policy that now grows tax-sheltered and forms part of her estate plan.",
  },
  {
    id: "4",
    title: "Better Coverage, Lower Premium",
    category: "Family Protection",
    description:
      "A family came in with an old group insurance policy from a previous employer. It was insufficient and overpriced.",
    result:
      "Replaced with an individual policy offering 3x the coverage at a lower monthly cost.",
  },
];

export const FAQ_ITEMS = [
  {
    question: "Is the consultation really free?",
    answer:
      "Yes, completely. There is no fee, no obligation, and no pressure. The first meeting is simply a conversation to understand your situation. You leave with a clearer picture of your options â€” whether you move forward or not.",
  },
  {
    question: "What does it mean that you are independent?",
    answer:
      "Huroon is not tied to any single insurance company. He has access to products from all major Canadian insurers and recommends only what genuinely fits your needs. His compensation never influences what he recommends.",
  },
  {
    question: "Who needs life insurance?",
    answer:
      "Anyone with dependents, a mortgage, debts, or someone who relies on their income. If your death or illness would create a financial hardship for someone you care about, life insurance is worth discussing.",
  },
  {
    question: "What is the difference between term and permanent life insurance?",
    answer:
      "Term insurance covers you for a set period â€” typically 10, 20, or 30 years â€” and is the most affordable way to get high coverage. Permanent insurance covers you for life and builds cash value over time. The right choice depends on your goals, and Huroon will walk you through both.",
  },
  {
    question: "What does critical illness insurance cover?",
    answer:
      "Critical illness insurance pays a tax-free lump sum if you are diagnosed with a covered condition such as cancer, heart attack, or stroke. You can use the money however you need â€” to cover lost income, medical costs, or anything else.",
  },
  {
    question: "How quickly can I get covered?",
    answer:
      "In many cases, coverage can be in place within days. Some policies offer simplified or no-medical-exam options that are even faster. Huroon will let you know what to expect based on your situation.",
  },
];
