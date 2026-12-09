export interface SunshineSolution {
  number: string;
  id: string;
  title: string;
  discipline: string;
  summary: string;
  details: string[];
}

export const sunshineInfoProfile = {
  companyName: 'SunShine Info',
  websiteUrl: 'https://www.thesunshineinfo.com/',
  founder: 'A. R. Albert',
  accreditation: 'ISO 9001:2015 Certified Installers',
  location: 'Padanthalumoodu, Tamil Nadu (PIN 629153)',
  capabilities: [
    'CCTV & Smart Surveillance (4K, Night Vision, Mobile Viewing)',
    'EPABX & Intercom Communication Networks',
    'Public Address (PA) & Voice Evacuation Systems',
    'Biometric Attendance & Access Control',
    'Enterprise Structured LAN, Fiber & Wi-Fi Networking',
    'Fire Hydrant, Addressable Fire Alarms & Gas Suppression',
    'Building & Perimeter Intrusion Automation',
  ],
  solutions: [
    {
      number: '01',
      id: 'catalogue-lead-site',
      title: 'Product Catalogue & Lead Site',
      discipline: 'Web Engineering',
      summary:
        'A structured hardware and installation showcase organized by sector, with technical specifications and direct site-survey requests.',
      details: [
        'Sector-filtered CCTV, EPABX, networking, and fire safety pages',
        'Specification sheets and direct site-visit scheduling',
      ],
    },
    {
      number: '02',
      id: 'quotation-system',
      title: 'Quotation & BOQ Request System',
      discipline: 'Sales Workflow',
      summary:
        'A guided estimation tool converting camera counts, cabling runs, and fire zones into branded GST-ready Bills of Quantities.',
      details: [
        'Standardized item-rate templates for repeatable estimates',
        'PDF quotation export and client approval tracking',
      ],
    },
    {
      number: '03',
      id: 'amc-service-tracker',
      title: 'AMC & Service Ticket Tracking',
      discipline: 'Operations Software',
      summary:
        'A central registry for Annual Maintenance Contracts, scheduled preventive visits, and breakdown response logs.',
      details: [
        'Automated contract renewal and inspection reminders',
        'Hardware serial history linked to each client site',
      ],
    },
    {
      number: '04',
      id: 'customer-portal',
      title: 'Customer Portal for Installed Systems',
      discipline: 'Client Experience',
      summary:
        'A private portal where facility managers review installed hardware, warranty terms, fire compliance logs, and open tickets.',
      details: [
        'Site-wise equipment inventory and certificate archive',
        'Self-service repair and inspection requests',
      ],
    },
    {
      number: '05',
      id: 'technician-scheduling-app',
      title: 'Technician Scheduling Mobile App',
      discipline: 'Flutter Mobile App',
      summary:
        'An offline-capable field application for installation crews to view daily routes, upload site photos, and record digital sign-offs.',
      details: [
        'Works reliably inside server rooms and basement sites',
        'Timestamped photo handover and customer signature capture',
      ],
    },
    {
      number: '06',
      id: 'attendance-cctv-dashboard',
      title: 'Attendance & CCTV Monitoring Concept',
      discipline: 'Unified Dashboard',
      summary:
        'A calm multi-branch console bringing together biometric shift attendance, door access events, and NVR camera health status.',
      details: [
        'NVR storage and camera online/offline telemetry',
        'Consolidated daily attendance and access log review',
      ],
    },
  ] satisfies SunshineSolution[],
};
