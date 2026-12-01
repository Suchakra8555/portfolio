import type { Resume } from './resume.types'

export const resume: Resume = {
  basics: {
    name: 'Suchakra Kumar Gattu',
    initials: 'SG',
    title: 'AI Engineer | Voice AI, LLM Inference and LLMOps',
    summary:
      'AI Engineer with 1.5+ years at CloudAngles. Lead engineer on One08labs, a self-hosted voice AI platform built on LiveKit with approximately 900 ms end-to-end latency that works with any STT, LLM, TTS, or telephony provider and replaced the managed Vapi platform. Built LLMOps infrastructure on mlangles: fine-tuning (SFT, DPO, LoRA, QLoRA), inference serving (vLLM, SGLang, TensorRT), quantization, and RAG evaluation. Replaced Agora with self-hosted LiveKit for a UK client and supported the stack from 1K to 1M users.',
    location: 'Hyderabad, Telangana, India',
    phone: '+91 8555059710',
    email: 'suchakrakumargattu@gmail.com',
    resumeUrl: '/resume',
    resumeFileUrl: '/Suchakra_Kumar_Gattu_Resume.pdf',
    links: {
      github: 'https://github.com/Suchakra8555',
      linkedin: 'https://www.linkedin.com/in/suchakra-kumar-gattu',
      leetcode: 'https://leetcode.com/u/Suchakra_Kumar/',
    },
  },

  about: {
    headline:
      "Hi, I'm Suchakra — an AI Engineer building self-hosted voice AI platforms, LLM inference and LLMOps infrastructure.",
    paragraphs: [
      "I'm an AI Engineer at CloudAngles with 1.5+ years of experience. I'm the lead engineer on One08labs, a self-hosted voice AI platform built on LiveKit. It reaches approximately 900 ms end-to-end voice latency, works with any STT, LLM, TTS or telephony provider, and replaced the managed Vapi platform, cutting voice-agent cost by about 60%. I also act as the primary technical point of contact for enterprise customers: gathering requirements, scoping solutions, and shipping frequent releases.",
      "On the platform side, I self-hosted the full LiveKit stack (Server, SIP, Ingress, Egress) and built the voice-agent orchestration layer on it: a cascaded STT, LLM and TTS pipeline over WebRTC, with SIP bridging so one platform serves both web and telephone calls. I integrated CPaaS and SIP trunk providers such as Twilio, Vonage and Vobiz, so customers aren't locked in to any single telephony vendor.",
      "I also built the LLMOps infrastructure behind mlangles, CloudAngles' LLMOps platform: staging environments, a model hub, automated deployment pipelines, a fine-tuning framework (SFT, DPO, full fine-tuning, LoRA, QLoRA), quantization and runtime-conversion pipelines, and RAG evaluation. I benchmarked self-hosted inference on vLLM, SGLang and TensorRT, and integrated NVIDIA Dynamo to disaggregate prefill and decode across separate devices, and those findings shaped the production serving stack.",
      "For a UK client (LudoStream-UK), I replaced Agora with a self-hosted LiveKit stack and supported it as usage scaled from 1K to 1M users, keeping bandwidth cost sustainable by running WebRTC media on dedicated machines at a cloud provider where bandwidth is far cheaper than on AWS.",
      'Before that, as a GenAI Developer Intern, I built a centralized monitoring dashboard for internal AI products, integrated computer vision models with Roboflow, and built LangGraph agents to automate enterprise workflows.',
    ],
    highlights: [
      'Self-Hosted Voice AI on LiveKit (WebRTC & SIP)',
      'LLM Inference (vLLM, SGLang, TensorRT, Dynamo)',
      'LLMOps & Model Operations',
      'Fine-tuning (SFT/DPO/LoRA/QLoRA)',
      'Quantization & Edge Inference (GGUF, ONNX)',
      'RAG Evaluation & Observability',
    ],
  },

  skills: [
    {
      category: 'Languages',
      items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C'],
    },
    {
      category: 'LLM Inference & Optimization',
      items: [
        'vLLM',
        'SGLang',
        'TensorRT',
        'NVIDIA Dynamo',
        'llama.cpp',
        'ONNX',
        'GGUF Quantization (Q4_K_M)',
        'Edge Inference Deployment',
      ],
    },
    {
      category: 'AI / ML',
      items: [
        'PyTorch',
        'TensorFlow',
        'Transformers',
        'LoRA',
        'QLoRA',
        'PEFT',
        'SFT',
        'DPO',
        'RAG',
        'LangChain',
        'LangGraph',
      ],
    },
    {
      category: 'MLOps & Evaluation',
      items: ['MLflow', 'Langfuse', 'Opik'],
    },
    {
      category: 'Voice AI & Real-Time',
      items: [
        'LiveKit (Server, SIP, Ingress, Egress, Agents)',
        'WebRTC',
        'SIP Trunking',
        'STT/TTS Pipelines',
        'Twilio',
        'Vonage',
        'Vobiz',
        'Vapi',
      ],
    },
    {
      category: 'Backend',
      items: [
        'FastAPI',
        'NestJS',
        'Node.js',
        'Express.js',
        'Flask',
        'Django',
        'SQLAlchemy',
        'Alembic',
        'Prisma',
      ],
    },
    {
      category: 'Cloud & Infrastructure',
      items: [
        'Linux (Ubuntu)',
        'Docker',
        'AWS (EC2, ECS, EBS, Bedrock, ALB, NLB, Target Groups, Security Groups)',
        'Dedicated-Server Hosting',
        'Prometheus',
        'Grafana',
        'cAdvisor',
        'Node Exporter',
      ],
    },
    {
      category: 'Frontend',
      items: ['React', 'React Router DOM', 'TanStack Router', 'TanStack Query'],
    },
    { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB'] },
  ],

  experience: [
    {
      id: 'cloudangles-swe',
      role: 'Software Engineer',
      company: 'CloudAngles, Hyderabad',
      logo: '/cloudangles.svg',
      logoBg: '#101114',
      start: 'Aug 2025',
      end: 'Present',
      bullets: [
        'One08labs (Lead): Lead engineering and serve as the primary technical point of contact (SPOC) for enterprise customers: gathering requirements, scoping solutions, and shipping frequent releases',
        'Self-hosted the complete LiveKit stack (Server, SIP, Ingress, Egress) and built the voice-agent orchestration layer on it: a cascaded STT, LLM, and TTS pipeline over WebRTC, with SIP bridging so one platform serves both web and telephone calls',
        'Reached approximately 900 ms end-to-end voice latency on the self-hosted stack, with STT, LLM, and TTS providers fully swappable per customer',
        'Replaced the managed Vapi platform with this self-hosted stack, cutting voice-agent cost by about 60%',
        'Integrated CPaaS and SIP trunk providers (Twilio, Vonage, Vobiz, and others) with call routing for reliable inbound and outbound AI voice calls, avoiding lock-in to any single telephony vendor',
        'mlangles (LLMOps Platform): Architected infrastructure for CloudAngles’ LLMOps platform: staging environments, model hub, and automated deployment pipelines, with dataset management, experiment tracking, and model versioning supporting internal and customer-facing use cases',
        'Built a fine-tuning framework supporting SFT, DPO, and full fine-tuning, plus parameter-efficient methods (LoRA, QLoRA)',
        'Benchmarked self-hosted LLM inference on vLLM, SGLang, and TensorRT, and integrated NVIDIA Dynamo to disaggregate prefill and decode across separate devices; the findings shaped the platform’s production serving stack',
        'Built quantization and runtime-conversion pipelines (llama.cpp, ONNX, TensorRT), including Q4_K_M GGUF conversion for on-device edge inference, shipped as a production platform feature',
        'Implemented evaluation pipelines for RAG applications covering hallucination detection, answer relevance, and context scoring',
        'Integrated Prometheus, Grafana, cAdvisor, and Node Exporter for production monitoring and observability',
        'LudoStream-UK (Agora to Self-Hosted LiveKit): Replaced Agora with a self-hosted LiveKit stack (LiveKit Server and Egress) for a UK client and supported it as usage scaled from 1K to 1M users',
        'Kept bandwidth cost sustainable at scale by running WebRTC media on dedicated machines at a separate cloud provider, where bandwidth is far cheaper than on AWS',
      ],
    },
    {
      id: 'cloudangles-genai-intern',
      role: 'GenAI Developer Intern',
      company: 'CloudAngles, Hyderabad',
      logo: '/cloudangles.svg',
      logoBg: '#101114',
      start: 'Mar 2025',
      end: 'Jul 2025',
      bullets: [
        'Built a centralized monitoring dashboard for internal AI products',
        'Integrated customized computer vision models with Roboflow for dynamic image classification',
        'Built LangGraph AI agents to automate enterprise workflows, and reusable UI components for chatbot and agent creation platforms',
      ],
    },
    {
      id: 'prathibha-sde-intern',
      role: 'SDE Intern',
      company: 'Prathibha Innovations, Hyderabad (Remote)',
      logo: '/Default_company.jpg',
      start: 'Dec 2024',
      end: 'Jan 2025',
      bullets: [
        'Built a custom user management system with Express.js, using Prisma ORM for scalable database operations',
      ],
    },
  ],

  projects: [
    {
      id: 'one08labs',
      title: 'One08labs: Self-Hosted Voice AI Platform',
      description:
        'Lead engineer on a self-hosted voice AI platform built on LiveKit (WebRTC, SIP) that replaced the managed Vapi platform, with fully swappable STT, LLM, TTS and telephony providers.',
      bullets: [
        'Self-hosted the complete LiveKit stack (Server, SIP, Ingress, Egress) and built a cascaded STT, LLM, TTS orchestration layer over WebRTC, with SIP bridging for web and telephone calls',
        'Reached approximately 900 ms end-to-end voice latency, with providers swappable per customer',
        'Cut voice-agent cost by about 60% by replacing the managed Vapi platform',
        'Integrated Twilio, Vonage, Vobiz and other CPaaS/SIP trunk providers with call routing, avoiding vendor lock-in',
      ],
      banner: '/VoiceAgents-Platform-Banner.jpg',
      tags: ['LiveKit', 'WebRTC', 'SIP', 'Voice AI'],
      sourceType: 'led-at-company',
    },
    {
      id: 'mlangles',
      title: 'mlangles: LLMOps Platform',
      description:
        "Built LLMOps infrastructure for CloudAngles' LLMOps platform: fine-tuning, inference serving, quantization and RAG evaluation, with staging, a model hub and automated deployment pipelines.",
      bullets: [
        'Fine-tuning framework supporting SFT, DPO, full fine-tuning, LoRA and QLoRA',
        'Benchmarked vLLM, SGLang and TensorRT, and integrated NVIDIA Dynamo to disaggregate prefill and decode across separate devices',
        'Quantization and runtime-conversion pipelines (llama.cpp, ONNX, TensorRT), including Q4_K_M GGUF conversion for edge inference',
        'RAG evaluation pipelines for hallucination detection, answer relevance and context scoring',
        'Production monitoring with Prometheus, Grafana, cAdvisor and Node Exporter',
      ],
      banner: '/llmops-platform-lead-banner.jpg',
      tags: ['LLMOps', 'Inference', 'Fine-tuning', 'Quantization'],
      sourceType: 'resume',
    },
    {
      id: 'ludostream-uk',
      title: 'LudoStream-UK: Agora to Self-Hosted LiveKit',
      description:
        'Replaced Agora with a self-hosted LiveKit stack (Server and Egress) for a UK client and supported it as usage scaled from 1K to 1M users.',
      bullets: [
        'Self-hosted LiveKit Server and Egress over WebRTC in place of Agora',
        'Kept bandwidth cost sustainable by running WebRTC media on dedicated machines at a separate cloud provider, where bandwidth is far cheaper than on AWS',
      ],
      banner: '/VoiceAgents-Platform-Banner.jpg',
      tags: ['LiveKit', 'WebRTC', 'Egress', 'Scaling'],
      sourceType: 'resume',
    },
    {
      id: 'llm-eval-toolkit',
      title: 'LLM Eval Toolkit',
      description:
        'An open-source evaluation and regression-testing framework for LLM pipelines — automating quality gates for model releases across RAG and agentic workflows.',
      bullets: [
        'Built a modular evaluation framework covering hallucination detection, answer relevance, context scoring, and prompt template versioning for LLM pipelines',
        'Implemented automated regression testing gates that compare model versions across custom metric suites before production deployment',
        'Integrated with Prometheus and Grafana to expose inference latency, token usage, and evaluation score dashboards for real-time LLMOps observability',
        'Designed the toolkit to be extensible with custom evaluation prompts and metric plugins for RAG, summarization, and agentic task evaluation',
      ],
      banner: '/llmops-platform-lead-banner.jpg',
      tags: ['LLMOps', 'Model Evaluation', 'Regression Testing', 'Observability'],
      sourceType: 'resume',
    },
    {
      id: 'agentic-voice-pipeline',
      title: 'Agentic Voice Pipeline',
      description:
        'An open-source real-time agentic voice pipeline built with LangGraph and streaming STT/TTS — demonstrating multi-agent orchestration, tool calling, and autonomous workflow execution for voice agents.',
      bullets: [
        'Designed and built a modular agentic voice pipeline: streaming STT, LangGraph multi-agent orchestration with tool calling and function invocation, and streaming TTS',
        'Implemented agent state management and memory persistence across conversation turns for context-aware voice interactions',
        'Achieved sub-1.5s end-to-end voice latency through streaming inference, parallel agent execution, and optimized audio chunking',
        'Packaged as a reusable, open-source framework with pluggable STT/TTS providers and configurable agent toolchains for rapid prototyping',
      ],
      banner: '/VoiceAgents-Platform-Banner.jpg',
      tags: ['Agentic AI', 'Voice Agents', 'LangGraph', 'Streaming Inference'],
      sourceType: 'resume',
    },
    {
      id: 'employee-attrition-predictor',
      title: 'Employee Attrition Predictor',
      description:
        'A machine learning web application for predicting employee attrition, giving HR teams actionable retention insights.',
      bullets: [
        'Developed a machine learning web application for predicting employee attrition using Flask',
        'Applied feature engineering and feature selection techniques to improve prediction accuracy',
        'Built an end-to-end prediction pipeline providing HR teams with actionable employee retention insights',
      ],
      banner: '/Employee-Attrition-Predictor.jpg',
      tags: ['Flask', 'Machine Learning', 'HR Analytics'],
      sourceType: 'resume',
    },
    {
      id: 'e-navigation',
      title: 'E-Navigation',
      description:
        'A dynamic Android navigation application built on the MERN stack, focused on efficient, user-friendly routing.',
      bullets: [
        'Built with MongoDB, Express, React Native, and Node.js',
        "Implemented Dijkstra's algorithm for effective and efficient navigation",
        'User-friendly interface focused on interaction and experience',
      ],
      banner: '/E-Navigation-banner.jpg',
      tags: ['MERN', 'React Native', 'Algorithms'],
      sourceType: 'resume',
    },
    {
      id: 'in-house-llm-application',
      title: 'In-House LLM Summarization Application',
      description:
        'An enterprise text summarization application built on DistilBART, fine-tuned for automated document summarization.',
      bullets: [
        'Developed an enterprise text summarization application using DistilBART',
        'Fine-tuned transformer models on custom datasets for improved summarization quality',
        'Built an automated document summarization workflow for enterprise knowledge management',
      ],
      tags: ['Transformers', 'NLP', 'Summarization'],
      sourceType: 'resume',
    },
  ],

  education: [
    {
      institution: 'Keshav Memorial Engineering College, Osmania University, Hyderabad',
      degree: 'Bachelor of Engineering in Computer Science and Engineering',
      specialization: 'AI & ML',
      logo: '/KMEC.png',
      years: '2021 - 2025',
      cgpa: '8.14',
      coursework: [
        'Machine Learning',
        'Advanced Machine Learning',
        'Deep Learning',
        'Operating Systems',
        'Computer Networks',
        'Database Management Systems',
        'Data Structures and Algorithms',
        'Image Processing',
        'Information Retrieval',
      ],
    },
  ],

  achievements: [
    {
      id: 'gold-medal-slste',
      title: 'Gold Medal — State Level Science Talent Search Examination (SLSTE)',
      description:
        'Achieved a gold medal in the State Level Science Talent Search Examination, reflecting a long-standing passion for science.',
    },
  ],
}
