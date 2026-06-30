export interface Program {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  description: string;
  image: string;
  duration: string;
  level: string;
  rating: number;
  reviewsCount: number;
  syllabus: string[];
  features: string[];
}

export interface ScheduledTraining {
  id: string;
  companyName: string;
  programTitle: string;
  startDate: string;
  endDate: string;
  method: string;
  participantsCount: number;
  status: 'Upcoming' | 'In Progress' | 'Completed';
  category: string;
}

export interface ConsultationSubmission {
  fullName: string;
  corporateEmail: string;
  phoneNumber: string;
  companyName: string;
  teamSize: string;
  trainingNeed: string;
  consultationDate: string;
  additionalNotes?: string;
  id?: string;
  submittedAt?: string;
}
