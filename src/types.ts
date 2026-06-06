export interface Course {
  id: string;
  title: string;
  subTitle: string;
  description: string;
  duration: string;
  batchSize: string;
  subjects: string[];
  timings: string;
  highlights: string[];
}

export interface Faculty {
  name: string;
  role: string;
  description: string;
  imageUrl: string;
  accentColor: string;
}

export interface Testimonial {
  name: string;
  course: string;
  comment: string;
  rating: number;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Inquiry {
  id: string;
  fullName: string;
  mobileNumber: string;
  course: string;
  goals: string;
  submittedAt: string;
  status: 'Pending' | 'Contacted' | 'Reviewing' | 'Enrolled';
  notes?: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  description: string;
  category: string;
}
