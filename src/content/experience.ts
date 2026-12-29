export type TimelineEntry = {
  title: string;
  organisation: string;
  type: "Education" | "Internship" | "Training";
  period: string | null;
  summary: string;
  details: string[];
  /** A titled piece of work, shown with its original wording. */
  work?: { title: string; translation?: string };
};

/** Newest first. Dates and roles match the CV in public/, so update both together. */
export const timeline: TimelineEntry[] = [
  {
    title: "Bachelor of Information Systems",
    organisation: "Universitas Atma Jaya Makassar",
    type: "Education",
    period: "Sep 2021 to Feb 2026",
    summary: "Graduated with a GPA of 3.59.",
    details: [],
  },
  {
    title: "Data Analyst Intern",
    organisation: "PLN Icon Plus Makassar",
    type: "Internship",
    period: "Aug to Sep 2024",
    summary:
      "Analysed network incident data to find trends and recurring issues, and built an interactive dashboard in Python, Streamlit and Excel for operational reporting.",
    details: [],
    work: {
      title:
        "Pemodelan Sistem Pendukung Pengambilan Keputusan Berdasarkan Data Tiket Insiden pada PLN Icon Plus Makassar",
      translation: "Modelling a decision support system based on incident ticket data at PLN Icon Plus Makassar",
    },
  },
  {
    title: "Machine Learning Cohort",
    organisation: "Bangkit Academy 2024",
    type: "Training",
    period: "Feb to Jun 2024",
    summary:
      "Graduated from a Google-led programme with more than 700 hours of Python, machine learning and data analysis. For the capstone we studied what readers say about Wattpad stories.",
    details: ["Web scraping with Scrapy", "Data cleaning and processing", "Sentiment analysis of user reviews"],
  },
];

export type Certificate = { name: string; issuer: string; date: string };

export const certificates: { title: string; items: Certificate[] }[] = [
  {
    title: "Data analytics and programming",
    items: [
      { name: "Google Data Analytics", issuer: "Bangkit Academy", date: "Mar 2024" },
      { name: "Google IT Automation with Python", issuer: "Bangkit Academy", date: "Mar 2024" },
      { name: "Belajar Analisis Data dengan Python", issuer: "Dicoding", date: "Mar 2024" },
      { name: "Mathematics for Machine Learning and Data Science", issuer: "DeepLearning.AI", date: "Mar 2024" },
      { name: "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software", issuer: "Dicoding", date: "Feb 2024" },
    ],
  },
  {
    title: "Machine learning",
    items: [
      { name: "TensorFlow: Advanced Techniques", issuer: "DeepLearning.AI", date: "Jun 2024" },
      { name: "TensorFlow Developer", issuer: "DeepLearning.AI", date: "May 2024" },
      { name: "TensorFlow: Data and Deployment", issuer: "DeepLearning.AI", date: "May 2024" },
      { name: "Structuring Machine Learning Projects", issuer: "DeepLearning.AI", date: "May 2024" },
      { name: "Machine Learning", issuer: "Stanford Online and DeepLearning.AI", date: "Apr 2024" },
    ],
  },
];
