export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "A health delivery system is defined as:",
    options: [
      "A financial institution for doctors",
      "An organized network of institutions, resources, and people to deliver health care services",
      "A political party focused on health",
      "A global network of pharmaceutical companies"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 2,
    text: "According to Roemer (1991), a health system is a combination of:",
    options: [
      "Doctors, nurses, and patients",
      "Tools, skills, and staff",
      "Resources, organization, financing, and management",
      "Hospitals, clinics, and pharmacies"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 3,
    text: "Which of the following is NOT one of the six building blocks of a Health System Conceptual Framework?",
    options: [
      "Service Delivery",
      "Health Workforce",
      "Medical Products & Technologies",
      "Environmental Contamination"
    ],
    correctAnswerIndex: 3
  },
  {
    id: 4,
    text: "In the health system building blocks, \"Mechanisms to pay for services (e.g., government funding, health insurance)\" refers to:",
    options: [
      "Governance",
      "Financing",
      "Information",
      "Technology"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 5,
    text: "What is a key feature of a Health System?",
    options: [
      "Components operate completely independently of each other",
      "It remains static and never changes over time",
      "Components interact with the political, social, and economic environment",
      "It only focuses on hospital care"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 6,
    text: "Compared to a \"Health System\", a \"Healthcare System\" is:",
    options: [
      "Broader",
      "Exactly the same",
      "Narrower",
      "Only related to mental health"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 7,
    text: "In the \"Capacity Pyramid\", what is at the very base (bottom) of the pyramid?",
    options: [
      "Tools",
      "Skills",
      "Staff and Infrastructure",
      "Structures, Systems and Roles"
    ],
    correctAnswerIndex: 3
  },
  {
    id: 8,
    text: "The primary goals of a Health System include all of the following EXCEPT:",
    options: [
      "Improve Health Outcomes",
      "Maximize out-of-pocket payments for patients",
      "Ensure Access",
      "Promote Efficiency"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 9,
    text: "Shielding individuals from catastrophic health expenses is defined as:",
    options: [
      "Financial Protection",
      "Responsiveness",
      "Enhancing Quality",
      "Promoting Efficiency"
    ],
    correctAnswerIndex: 0
  },
  {
    id: 10,
    text: "Meeting the legitimate expectations of patients regarding non-medical aspects of care (e.g., dignity, confidentiality) is known as:",
    options: [
      "Efficiency",
      "Financial Protection",
      "Responsiveness",
      "Service Delivery"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 11,
    text: "According to the WHO, a clear health policy can achieve which of the following?",
    options: [
      "Define a vision for the future",
      "Outline priorities",
      "Build agreement and inform people",
      "All of the above"
    ],
    correctAnswerIndex: 3
  },
  {
    id: 12,
    text: "Vaccination policy and Tobacco control policy are examples of:",
    options: [
      "Global health policies",
      "Public health policies",
      "Mental health policies",
      "Pharmaceutical policies"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 13,
    text: "A hospital or a group of physician practices acting in concert in an area is an example of:",
    options: [
      "A local government",
      "A Health Delivery Organization (HDO)",
      "A pharmaceutical company",
      "A health insurance policy"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 14,
    text: "Which of the following is a task of the Federal Ministry of Health?",
    options: [
      "Establishing general toilets",
      "Controlling mosquitoes and insects",
      "Establishing national pharmaceutical policies",
      "Supervising the building of houses"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 15,
    text: "Setting plans and policies according to strategies of national plan guides is a function of:",
    options: [
      "The Federal Ministry of Health",
      "States Ministry of Health",
      "Localities",
      "The World Health Organization"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 16,
    text: "Which administrative level is responsible for supervising drinking water to confirm fit and safety to avoid contamination?",
    options: [
      "Federal Ministry of Health",
      "States Ministry of Health",
      "Localities",
      "Global Health Organizations"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 17,
    text: "Establishing and managing slaughterhouses is a function of:",
    options: [
      "Federal Ministry of Health",
      "States Ministry of Health",
      "Localities",
      "National Health Laboratories"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 18,
    text: "The Local Health System (LHS) depends on the concept of:",
    options: [
      "Secondary health care",
      "Primary health care (PHC)",
      "Tertiary health care",
      "Global health care"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 19,
    text: "The principles of the Local Health System (LHS) include all EXCEPT:",
    options: [
      "Centralization of delivery system",
      "Fairness of services distribution",
      "Local community participation",
      "Coordination of health sectors"
    ],
    correctAnswerIndex: 0
  },
  {
    id: 20,
    text: "The process for meeting health needs of a population through deliberate promotive, preventive, curative and rehabilitative programmes is the definition of:",
    options: [
      "Strategy",
      "Health Information",
      "Service Delivery",
      "Health Financing"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 21,
    text: "Service delivery models include:",
    options: [
      "Only the medical model",
      "Only the people-centred model",
      "Medical model and people-centred model",
      "Financial model and political model"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 22,
    text: "Which of the following is a characteristic of effective service delivery?",
    options: [
      "Comprehensiveness",
      "Continuity of care",
      "Person centered",
      "All of the above"
    ],
    correctAnswerIndex: 3
  },
  {
    id: 23,
    text: "Which of the following is considered a \"Management Function\"?",
    options: [
      "Policy formulation, planning and programming",
      "Financial management",
      "Asset management",
      "All of the above"
    ],
    correctAnswerIndex: 3
  },
  {
    id: 24,
    text: "Among the Essential Public Health Functions is:",
    options: [
      "Increasing catastrophic health expenses",
      "Health Promotion",
      "Fragmenting the health sector",
      "Privatizing all hospitals"
    ],
    correctAnswerIndex: 1
  },
  {
    id: 25,
    text: "The ability of a system to deliver health care effectively to those who need it when they need it is the definition of:",
    options: [
      "Strategy",
      "Governance",
      "Capacity",
      "Responsiveness"
    ],
    correctAnswerIndex: 2
  },
  {
    id: 26,
    text: "The primary purpose of a health delivery system is to deliver health care services to meet the health needs of a target population.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 27,
    text: "According to the World Health Report 2000, a health system's primary intent is ONLY to restore health, not to promote or maintain it.",
    options: ["True", "False"],
    correctAnswerIndex: 1
  },
  {
    id: 28,
    text: "Health Workforce includes doctors, nurses, technicians, administrators, and community health workers.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 29,
    text: "Health systems are static and do not evolve over time.",
    options: ["True", "False"],
    correctAnswerIndex: 1
  },
  {
    id: 30,
    text: "A healthcare system is often described in terms of the levels of healthcare and organizational structure of the Ministry responsible for health.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 31,
    text: "Health Systems Strengthening (HSS) aims to achieve more equitable and sustained improvements across health services and health outcomes.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 32,
    text: "Promoting efficiency in a health system means using resources optimally to avoid waste.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 33,
    text: "Health policy can be defined as decisions, plans, and actions undertaken to achieve specific healthcare goals within society.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 34,
    text: "Strategy generally involves setting goals, determining actions to achieve the goals, and mobilizing resources to execute the actions.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 35,
    text: "Resources available to achieve health goals are usually unlimited.",
    options: ["True", "False"],
    correctAnswerIndex: 1
  },
  {
    id: 36,
    text: "Supervising medical research conducted on humans to ensure it is consistent with professional ethics is a task of the Federal Ministry of Health.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 37,
    text: "Surveilling and monitoring epidemic diseases and quarantine procedures is a function of the Localities, not the Federal Ministry of Health.",
    options: ["True", "False"],
    correctAnswerIndex: 1
  },
  {
    id: 38,
    text: "Supplying human resources and financial support are functions of the States Ministry of Health.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 39,
    text: "Promoting environmental health is a task of Localities.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 40,
    text: "The Federal Ministry of Health is responsible for rubbish and waste disposal for humans and animals.",
    options: ["True", "False"],
    correctAnswerIndex: 1
  },
  {
    id: 41,
    text: "Nominating midwives to train is a function of Localities.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 42,
    text: "The Local Health System (LHS) introduces services for an unlimited group of population without geographical boundaries.",
    options: ["True", "False"],
    correctAnswerIndex: 1
  },
  {
    id: 43,
    text: "One of the functions of the LHS is specifying health service needs according to accredited standards.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 44,
    text: "Health information linkage requires the comprehensive collection, analysis, and interpretation of data to monitor UHC.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 45,
    text: "Aid coordination (in severely aid-dependent health sectors) is considered a management function.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 46,
    text: "Social Participation in Health is NOT an Essential Public Health Function.",
    options: ["True", "False"],
    correctAnswerIndex: 1
  },
  {
    id: 47,
    text: "Reducing the impact of Emergencies and Disasters on Health is one of the Essential Public Health Functions.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 48,
    text: "In a disrupted health sector, systemic capacity is likely to improve.",
    options: ["True", "False"],
    correctAnswerIndex: 1
  },
  {
    id: 49,
    text: "Personal capacity can sometimes increase during a crisis in a disrupted health sector.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  },
  {
    id: 50,
    text: "Capacity is strongly affected by constraints external to the health sector.",
    options: ["True", "False"],
    correctAnswerIndex: 0
  }
];
