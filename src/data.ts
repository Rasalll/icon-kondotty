import { Course, Faculty, Testimonial, FAQItem, GalleryItem } from './types';

export const COURSES: Course[] = [
  {
    id: '10th-std',
    title: '10th Standard / SSLC',
    subTitle: 'English & Malayalam Medium Batches',
    description: 'Comprehensive academic tuition with separate English Medium & Malayalam Medium batches. Includes regular test papers, syllabus revision, and personalized doubt clarification.',
    duration: 'Full Academic Year',
    batchSize: 'Max 20 Students / Batch',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Languages', 'Social Science', 'English'],
    timings: 'Daily Evening 4:30 PM - 6:30 PM',
    highlights: [
      'Separate English and Malayalam medium batches',
      'Comprehensive syllabus coverage & rigorous revisions',
      'Regular board-pattern mock examinations',
      'Daily worksheets and concept exercises',
      'Dedicated post-class doubt solving counters'
    ]
  },
  {
    id: '9th-std',
    title: '9th Standard',
    subTitle: 'English & Malayalam Medium Foundation',
    description: 'Excellent foundation program in English and Malayalam medium batches. Focuses on bridging subject gaps and preparing students thoroughly for their crucial board exam year.',
    duration: 'Full Academic Year',
    batchSize: 'Max 20 Students / Batch',
    subjects: ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'Languages', 'English'],
    timings: 'Alternative Days 4:30 PM - 6:30 PM',
    highlights: [
      'Separate English and Malayalam medium batches',
      'Step-by-step math and science basics made simple',
      'Weekly assessments with detailed progress tracking',
      'Helpful conceptual worksheets and peer loops',
      'Structured notes and reference handbooks provided'
    ]
  }
];

export const FACULTY: Faculty[] = [
  {
    name: 'Dr. Sneha Nair',
    role: 'HOD - Physics',
    description: '15+ years of teaching excellence in senior secondary physics, unlocking high-tier comprehension of quantum mechanics and electromagnetism.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC-NKL1ui9IuK-4IIPjISfc6jOFglftduJ8wtHxceTOyqy3_o3bJXTXflatoq323UkdfKhlT6gHBjZ55l6QaFRKZsTpYA01oG0Qa07wryOHAkXLukPk1PfiIauaCwUtnEk4OWIvsSK34NwuWaZFXZUKs9FxnywmmLJJ74Z9Lz1Xz_SclSLzZe5Remas6y72fFL1w91RzA-GixTTfyCZF11KNQiPFcVW2PpKTpkaEWoZ0INQIQv38t1k5KSUyTfOQksAB3PvRFHmbiYm',
    accentColor: 'border-primary'
  },
  {
    name: 'Prof. Alex Mathew',
    role: 'Maths Expert',
    description: 'Renowned for simplifying complex calculus, algebraic equations, and vector geometries into visual, easy-to-grasp pathways.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJqZ3CaHOwqjMCBZDy4olYLNSUzMwXRVEBEM-StUVMYOCOZGSvbGPiIsbX4TBjkZqXpcl7v9iuQ-r7LGNrPtvG74huh1BKNOYlFJ_wtc5oRW2kY4wx-LcNaUZCY5XCoelxXTOii7wuXnOJLU3o-q9rcEaT5DoRxOihQ_cFxGxhEyWEDhTcngPeY8PGhNN1EG1RmhhuTGjnMko-3bhAAgFUyZI8eeL_Nucr_OT1LGonNpz7nXrZ2LCukZAp8xMKtzg_rrJf7Y5IWpJi',
    accentColor: 'border-primary'
  },
  {
    name: 'CA Deepak Raj',
    role: 'Commerce Lead',
    description: 'A practicing Chartered Accountant sharing real-world industry insights, simplifying ledgers, accounts balances, and financial streams.',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQH3Al_9mBLz97CCC6dpNazNasIyJP7nSEHUFOduRCogFXVQumH8p1ptTmrWBXjylUO0wJZiejgDwHU7z00iwJU_p8qTApG0DhjjArri1HfzfSCpLFHxoa4Qf_-3sHExj-fcLSuMT1Ag2blEwh9xWX4UyPtJTJpedhNzD9t6J7XUb5oSdFgi1gPDKM_VWctWzJ1VCul8qdwDsF0_PYnQttZhSP5_oSWNANlxNdMGtTLnDHnUiK5QCDP4qyObirpJLXJR-ABRS4p_zH',
    accentColor: 'border-primary'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rahul Sharma',
    course: 'Plus Two Science',
    comment: '"Icon Tuition Center transformed my approach to Science. The faculty makes even the hardest concepts feel easy. Highly recommended for Plus Two students!"',
    rating: 5
  },
  {
    name: 'Anjali Menon',
    course: 'SSLC 2023 Batch',
    comment: '"The regular test papers and personalized feedback helped me score 95% in my SSLC exams. Definitely the premier training hub in our district!"',
    rating: 5
  },
  {
    name: 'Karthik S. Kumar',
    course: 'Plus One & Two Science',
    comment: '"The dual focus on school exams alongside NEET/JEE practice build unmatched confidence. The teachers spent late hours clearing my complex query loops."',
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'What is the teacher-student ratio at Icon?',
    answer: 'We maintain a strict 1:20 ratio to ensure every student receives dedicated attention, personalized workspace support, and can resolve any doubts right during the micro-sessions.'
  },
  {
    question: 'Do you provide study materials?',
    answer: 'Yes, we provide printed chapter-wise notes, conceptual maps, previous year compilations, structured worksheets, and specialized mock exam papers for all courses.'
  },
  {
    question: 'Are there weekend batches?',
    answer: 'Yes, we offer weekend intensive batches with highly structured timetables specifically designed for students preparing for entrance integrations and board reviews concurrently.'
  },
  {
    question: 'How are test results shared with parents?',
    answer: 'Test results are evaluated and sent via SMS alongside details in our communication log within 24 hours of examination. Regular Parent-Teacher interactions occur monthly.'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCaHM1po_rwl1A9y-_DFPb0qfccoRbEB9aV32wIjiEmMxZOjtrsK92-R7XfEkJ__yOJZ_wBDMfZyp4iT0XO9Et7NsKyqB75--c0J7KPlEWc5xt8AJGn3Zv_zLEGCWq7so-rfr9Ixy10bxqhUZkvX-mhDr65j9HKSM4CImzp8TEZmsiqrVNu9lJGitE9U-3OSgNzn8GLZ-JjuMVRbtA0Dh597su3kcnHCdO3exAc3EYK7VXIJ8hJFmpJv2pJI_xVbGDdrkP2MjKLH-FK',
    description: 'Triumphant students cheering and celebrating their record-breaking examination results together outside the campus facade.',
    category: 'Celebrating Results'
  },
  {
    id: 'g2',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVdX8jy9AvXOOmHKnZJ1MlnHrIkW2pok8xx65YMB1CclckYz_Pv_sr01j5n8NHop0v3fbmmdmAIxZefEIKtSxHz8_QJP4F9bJ4rb5jfilMn4Yj47uYE6eSow5VXrdGAAD4SYBBifO2-9pXW7avw-XuRvjBYISTobfTWLvi51zaFAS_yFti3yAStRiUYAS9ad2F5HyeTtRHAw_LlH3Bd4MPD01GVqbap0qmtJQ5NvZge84s8HYwleyThFjtRHv4IuKRovSb350Z2bJy',
    description: 'Close-up of highly focused students collaborating on custom scientific projects within our resource lab.',
    category: 'Science Laboratory'
  },
  {
    id: 'g3',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDThdk7Hf-JiX6297vS9X5fX9z6igPy9_jzoppb7E4TvP4BTiirZvqePSor2EwdpYBPGBYgaccd5XQNTyyvRUuHKbaFlVQrd_z_HonypPM3sa3A0dkxzMyuMTS7QohAkpoci5SOB9iVE2RTpS9RN5HgD_FrYrwk7sqFrB0rML-tKqwAlfAbhT3NOVhZM_4db0rsPymzQ94kY_2mcLFL0cJumNuk2L5pHA688k1kTSTUbW3nXKPR2VCfnztfIvRzT6vi6j2cOEGWY8eC',
    description: 'Innovative digital classrooms equipped with smartboards, rendering conceptual physics dynamic and clear.',
    category: 'Digital Classroom'
  },
  {
    id: 'g4',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD010DQ2Y0Zi9WkWATqHAfgTjLCWioieDDfF418rocl6AEspP0PFtC8kyq2StYYyuNrXWaKyibEnj5Rn-z8SzbVzIgQw50WrAf_SsWgYaSZcXpkpLhyIwJWS1AeNcKpS2ekNI3kJ4p-M_IaA-Ml_It_v_mdOzPrCCbcb0PeN0IKQNgMoB3XuLr_NEiReKgcSxFSP2ZqQlK419HtTz6TJBybPSbSYxA_jDJ2MKxD2iIxz3cUQdFQ_FBFPwbRktbJc6H1aX2XGT8pPcx1',
    description: 'Cozy and dynamic lounge zones that foster friendly peer-to-peer discussions and balanced mental breathing.',
    category: 'Relaxation Zone'
  },
  {
    id: 'g5',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlptBzu2pzWwwPCpC9vVz1gYD76mnL9yADt499ttJmor91RBMOzT8HC4jlRTCj3hJ9opKRm-pZsRV68nI8CdqmWUjeq9XW9RMgoA2uccDAX_U-8nEdRiEdn6ltzG0cWzMeLRxF_8Z6cvq66AAYPPQPPLwxhWqrLqVEYWNsHKS4iERw6z0Noi33OpcEyBK0e8IZ3OPonyBaslA1e6abjPsVXMRAFW7ubJkmKstK1hU2s0Qk_56RrF6K9bRZAuo6b52skJDYfxVl14by',
    description: 'Serene, well-guided evening study libraries where students consolidate mathematics and language streams.',
    category: 'Resource Library'
  }
];

export const INSTAGRAM_POSTS = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBS7NS3f9Yj6gMO5MI1nKNa0MhvPGLfuWUo-SMsv9VTSij_9smOYN_Ca_LePouIrfXMFFghTJp6BmlfDt--SSbR23kyHxACugcBKS5kbzV6Myt6fnSjMWYGpJ2QfKsMj3RgGZj7A_lUWuKrKXbsUzOCYq5NE1EJkvMD9C4piiNWTiw0unfAAISz2jhKF2f5xll9PMrkM4XK4l7GlGfjbEAz7BKroTug51o98v6Gj1raDNvepVMn2_ireyJZH9VEoGSZbLDmoVAXjKMG',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuC5KCvHNT_N08I6fXSMcNgI2ErP0nBhQiMS2r_RF0wrg18r89nFwI37qmHdRyi6yY_55a_BmixPT5Sk2k1opg2I0eVfsWsxGN3W_HRRPn3IoeiToGI7yjbrqvdbczZNZMh0IWlJTwtoe8qg71Fohgl_2c5q1GZ06cLJiom82pKlpJpmDgz3Xh6SZh6gdEOwevV5NNZbDORXtiMt1Vrtip-PK_k4KTvDEA8gmGMdYoMWG2UW7Gq4FBakl2E9qCHKIKQFypODBqAf4qkc',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDjw0_Mz34kI0ZiiAN7IQRbiFoRM8tzTDEqMa4K_rLqEATTqM7zH5rGfvYvSSOUtP9XOYTeTh1p1UAJbO4t1u0PcjmeB6i00RPvKK8TOorhbHRMbfZa4DvI-67yKiU2YMdG1F3tJbTF5F2fSXnEEIzmP2pYMAC_w6xkal1AX9yC-kmdlelBMreSLQqdFgBGDhgVjAlVzXDRiF2OEY24Bn7gcsSFJYw7dzFcUKmrkqDVXrMuWQK9l0y8NaXFr7rpaQ1HcjOff3pD4zd_',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDrVZijyPRUmtKnF60M0nNfOlh8GbJCpgXRLrHIQrYZl3uj8y_-TEAO-IOhsCFswLDBwRpfKfY4gcK49wHUkN6OfwxHwPUyHLTIHe0BpgKZKk7SxFO55L_8nos4M1BBy5Oj--oAirpWaGHYXxWjVvm-RTIxYWcYPVCV2jAqsIJqi4mfIB9yfqupOHsR4qdxm36zGxFA8V6D_eAePMzov3kci883vpprurUji_0IMHW0U6-f8r2l3xzitrkr4y6t1GjQAPSBLf4SlNeC',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuA3BE-aPeIJpQK1wlB3SSUZnfp-Y1hj2a6HXeauEVYU1Zi7I4lNZ5_ZUw6-dv8Xau9I2uoBPqyN1bX7BQ0m29yrfWyE7D27onq4n1EV4v6oo-bJBclpGhSQiQILiJk5UqpATzLcUGGCn7c6Q7XlFOrRQEh6vakCnZPKX9L0KVEx5eMgTaZ54RWrzS4x42lfS1POPRCsRtnrDOTR7CX-3Y1Z_3IpORqsB-Y4ZKpqzQGJfUPEbMY-XF5x9mK2eVAoZT1LeiNFtCsA-4wP',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCPz-yXilyHdv6CO1CEdIBywEB3wTc5-AX6esn8EVaveMBK71W9HjJ3qBApDVBy_p6uNsby8QGDst-UHD3aBztd-9-QJURoCFJPbXD6D7HzOfVDyhUnALL2U439vNaRNsTu7xZOk6Hq2gyEtwGs86XCYqZyWUvrRzoxW0AwLt6hCg-M2UCmVjerIBVa6FPHNPgusp0cyz0daDHkFn324MTAPKPVxCM0cyLFe2_-89CttJmFnezR9nV2y9MRzJ4x5Jzd7CO_xG0YIBEH'
];
