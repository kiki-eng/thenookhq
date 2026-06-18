const PROGRAMS = [
  {
    id: 'frontend-development',
    name: 'Frontend Development',
    description: 'Build modern, responsive web applications with HTML, CSS, JavaScript, and popular frontend frameworks.',
  },
  {
    id: 'mobile-app-development',
    name: 'Mobile App Development',
    description: 'Create cross platform mobile apps with industry standard tools and best practices.',
  },
  {
    id: 'backend-development',
    name: 'Backend Development',
    description: 'Design APIs, manage databases, and build scalable server side applications.',
  },
  {
    id: 'data-engineering',
    name: 'Data Engineering',
    description: 'Pipeline data, build ETL workflows, and work with cloud data platforms.',
  },
  {
    id: 'azure-solutions-associate',
    name: 'Azure Solutions Associate',
    description: 'Prepare for cloud architecture and Microsoft Azure certification pathways.',
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    description: 'Analyze datasets, create insights, and communicate findings with data tools.',
  },
];

const APPLICATION_STATUSES = [
  'Registered',
  'Interview Scheduled',
  'Accepted',
  'Rejected',
  'Payment Pending',
  'Payment Confirmed',
  'Enrolled',
];

const STATUS_TRANSITIONS = {
  Registered: ['Interview Scheduled', 'Rejected'],
  'Interview Scheduled': ['Accepted', 'Rejected'],
  Accepted: ['Payment Pending'],
  Rejected: [],
  'Payment Pending': ['Payment Confirmed'],
  'Payment Confirmed': ['Enrolled'],
  Enrolled: [],
};

module.exports = { PROGRAMS, APPLICATION_STATUSES, STATUS_TRANSITIONS };
