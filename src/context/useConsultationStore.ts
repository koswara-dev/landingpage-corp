import { create } from 'zustand';
import { Program, ScheduledTraining, ConsultationSubmission } from '../types';

const initialPrograms: Program[] = [
  {
    id: 'software-react-node',
    title: 'Fullstack Web Developer (React & NodeJS)',
    category: 'software',
    categoryLabel: 'Software Engineering',
    description: 'Pelatihan intensif untuk menguasai pembuatan aplikasi web modern dari sisi client hingga server dengan studi kasus enterprise.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
    duration: '12 Minggu (24 Sesi)',
    level: 'Intermediate',
    rating: 4.8,
    reviewsCount: 124,
    syllabus: [
      'Minggu 1-3: Advanced React, Hooks, Router, dan State Management (Zustand)',
      'Minggu 4-6: Backend Development dengan NodeJS, Express, dan RESTful API',
      'Minggu 7-9: Desain Database Relasional (PostgreSQL) & NoSQL (MongoDB)',
      'Minggu 10-12: Integrasi Frontend-Backend, Security (JWT, CORS), & Deployment'
    ],
    features: ['Sertifikat Kompetensi', 'Mentoring 1-on-1', 'Studi Kasus Riil Korporasi', 'Akses Kelas Rekaman Selamanya']
  },
  {
    id: 'software-golang',
    title: 'Modern Backend Engineering with Go (Golang)',
    category: 'software',
    categoryLabel: 'Software Engineering',
    description: 'Membangun arsitektur backend microservices yang scalable, berkinerja tinggi, dan mendukung konkurensi tingkat tinggi menggunakan bahasa Go.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    duration: '8 Minggu (16 Sesi)',
    level: 'Advanced',
    rating: 4.9,
    reviewsCount: 86,
    syllabus: [
      'Minggu 1-2: Dasar-dasar Go, Pointers, Structs, Interface, & Go Concurrency (Goroutines & Channels)',
      'Minggu 3-4: REST API Development, GORM, Database Postgres, & Clean Architecture',
      'Minggu 5-6: Microservices Architecture, gRPC Protocol, & Message Broker (RabbitMQ)',
      'Minggu 7-8: Automated Testing, Benchmark, Docker Containerization, & CI/CD Deployment'
    ],
    features: ['Sertifikat Kompetensi', 'Review Kode Instruktur', 'Microservices Hands-on', 'Panduan Karir & Portofolio']
  },
  {
    id: 'devops-cloud',
    title: 'Cloud Architecture & DevOps Practitioner',
    category: 'devops',
    categoryLabel: 'DevOps & Cloud',
    description: 'Belajar otomatisasi infrastruktur cloud enterprise dengan AWS, Docker, Kubernetes, dan pipeline CI/CD yang andal.',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=800&q=80',
    duration: '10 Minggu (20 Sesi)',
    level: 'Advanced',
    rating: 4.7,
    reviewsCount: 95,
    syllabus: [
      'Minggu 1-3: Linux Administration, Bash Scripting, & Docker Containerization',
      'Minggu 4-6: Cloud Providers (AWS/GCP) & Infrastructure as Code menggunakan Terraform',
      'Minggu 7-8: Otomatisasi CI/CD Pipelines dengan GitHub Actions & GitLab CI',
      'Minggu 9-10: Kubernetes Orchestration, Helm Charts, Logging (ELK), & Monitoring (Prometheus)'
    ],
    features: ['Sertifikat Kompetensi', 'Akses Akun Lab AWS/GCP', 'Hands-on Kubernetes cluster', 'Dukungan Teknis Pasca-Kelas']
  },
  {
    id: 'data-ml',
    title: 'Data Science & Machine Learning for Business',
    category: 'data',
    categoryLabel: 'Data Science & AI',
    description: 'Menganalisis data bisnis skala besar dan merancang model machine learning prediktif menggunakan Python untuk mendukung keputusan korporat.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    duration: '10 Minggu (20 Sesi)',
    level: 'Intermediate',
    rating: 4.9,
    reviewsCount: 112,
    syllabus: [
      'Minggu 1-3: Analisis Data dengan Python (Pandas, NumPy) & Visualisasi Data (Matplotlib, Seaborn)',
      'Minggu 4-6: SQL Advanced untuk Query Bisnis & Exploratory Data Analysis (EDA)',
      'Minggu 7-9: Implementasi Algoritma Machine Learning Supervised & Unsupervised (Scikit-Learn)',
      'Minggu 10: Model Evaluation, Deployment API, & Dashboard Reporting (Streamlit/Tableau)'
    ],
    features: ['Sertifikat Kompetensi', 'Studi Kasus Riil Data Korporasi', 'Mentoring Data Expert', 'Review Portofolio Kaggle']
  },
  {
    id: 'cyber-security',
    title: 'Enterprise Cyber Security & Ethical Hacking',
    category: 'cyber',
    categoryLabel: 'Cyber Security',
    description: 'Mengamankan infrastruktur TI perusahaan, menganalisis celah keamanan, dan mempersiapkan sertifikasi keamanan industri resmi.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    duration: '8 Minggu (16 Sesi)',
    level: 'Advanced',
    rating: 4.8,
    reviewsCount: 78,
    syllabus: [
      'Minggu 1-2: Kriptografi Dasar, Network Security Protocols, & Linux Security Hardening',
      'Minggu 3-4: Vulnerability Assessment & Penetration Testing (VAPT) dengan Kali Linux',
      'Minggu 5-6: Web Application Pentesting, OWASP Top 10, & Social Engineering',
      'Minggu 7-8: Incident Response, Security Compliance (ISO 27001), & Simulasi Ujian Sertifikasi CEH'
    ],
    features: ['Sertifikat Kompetensi', 'Lab Hacking Berlisensi', 'Instruktur Bersertifikasi CEH/CISSP', 'Materi Sesuai Standar ISO']
  },
  {
    id: 'ai-productivity',
    title: 'AI for Productivity (Claude, Openclaw, n8n, Vibe Coding)',
    category: 'data',
    categoryLabel: 'Data Science & AI',
    description: 'Pelatihan intensif bagi korporasi untuk meningkatkan produktivitas tim melalui pemanfaatan AI modern, otomatisasi workflow tanpa kode (n8n), dan vibe coding.',
    image: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=1032&auto=format&fit=crop',
    duration: '6 Minggu (12 Sesi)',
    level: 'Beginner to Intermediate',
    rating: 4.9,
    reviewsCount: 64,
    syllabus: [
      'Minggu 1-2: Pemanfaatan AI Modern (Claude, ChatGPT) untuk produktivitas kerja harian dan prompt engineering tingkat lanjut',
      'Minggu 3-4: Otomatisasi proses bisnis & workflow korporat menggunakan tools n8n (no-code/low-code integrations)',
      'Minggu 5: Konsep Vibe Coding untuk percepatan pembangunan aplikasi web & script otomatis secara mandiri',
      'Minggu 6: Integrasi Openclaw & setup AI lokal untuk keamanan data internal perusahaan'
    ],
    features: ['Sertifikat Kompetensi', 'Hands-on Otomatisasi n8n', 'Akses Template Workflow', 'Sesi Studi Kasus Produktivitas']
  }
];

const initialSchedules: ScheduledTraining[] = [
  {
    id: 'sch-1',
    companyName: 'PT Bank Central Asia Tbk (BCA)',
    programTitle: 'Modern Backend Engineering with Go (Golang)',
    startDate: '2026-07-06',
    endDate: '2026-08-28',
    method: 'On-site (Gedung Menara BCA)',
    participantsCount: 18,
    status: 'Upcoming',
    category: 'software'
  },
  {
    id: 'sch-2',
    companyName: 'PT Telkom Indonesia (Persero) Tbk',
    programTitle: 'Cloud Architecture & DevOps Practitioner',
    startDate: '2026-06-15',
    endDate: '2026-08-21',
    method: 'Hybrid (Online + Landmark Tower)',
    participantsCount: 25,
    status: 'In Progress',
    category: 'devops'
  },
  {
    id: 'sch-3',
    companyName: 'PT GoTo Gojek Tokopedia Tbk',
    programTitle: 'Fullstack Web Developer (React & NodeJS)',
    startDate: '2026-07-20',
    endDate: '2026-10-09',
    method: 'Online Interactive Live Class',
    participantsCount: 14,
    status: 'Upcoming',
    category: 'software'
  },
  {
    id: 'sch-4',
    companyName: 'PT Astra International Tbk',
    programTitle: 'Data Science & Machine Learning for Business',
    startDate: '2026-05-11',
    endDate: '2026-07-17',
    method: 'Hybrid (Astra Head Office)',
    participantsCount: 20,
    status: 'In Progress',
    category: 'data'
  },
  {
    id: 'sch-5',
    companyName: 'PT Indofood Sukses Makmur Tbk',
    programTitle: 'Enterprise Cyber Security & Ethical Hacking',
    startDate: '2026-03-09',
    endDate: '2026-05-01',
    method: 'On-site (Indofood Plaza)',
    participantsCount: 12,
    status: 'Completed',
    category: 'cyber'
  }
];

export interface ConsultationState {
  programs: Program[];
  scheduledTrainings: ScheduledTraining[];
  activeCategory: string;
  submissions: ConsultationSubmission[];
  lastSubmission: ConsultationSubmission | null;
  setActiveCategory: (category: string) => void;
  addSubmission: (submissionData: ConsultationSubmission) => void;
  clearLastSubmission: () => void;
}

export const useConsultationStore = create<ConsultationState>((set, get) => ({
  programs: initialPrograms,
  scheduledTrainings: initialSchedules,
  activeCategory: 'all',
  submissions: JSON.parse(localStorage.getItem('b2b_consultations') || '[]'),
  lastSubmission: null,

  setActiveCategory: (category) => set({ activeCategory: category }),
  
  addSubmission: (submissionData) => {
    const newSubmission: ConsultationSubmission = {
      ...submissionData,
      id: `sub-${Date.now()}`,
      submittedAt: new Date().toISOString()
    };
    
    const updatedSubmissions = [...get().submissions, newSubmission];
    localStorage.setItem('b2b_consultations', JSON.stringify(updatedSubmissions));
    
    set({ 
      submissions: updatedSubmissions,
      lastSubmission: newSubmission
    });
  },

  clearLastSubmission: () => set({ lastSubmission: null })
}));
