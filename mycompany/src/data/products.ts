export type ProductSlug =
  | 'erp-system'
  | 'attendance-tracking'
  | 'work-management'
  | 'service-amc-management'
  | 'visitor-access-management'
  | 'cctv-security-monitoring'
  | 'inventory-billing'
  | 'customer-portal-crm';

export interface ProductStep {
  number: string;
  title: string;
  description: string;
}

export interface ProductItem {
  number: string;
  slug: ProductSlug;
  name: string;
  category: string;
  summary: string;
  features: string[];
  howItWorks: ProductStep[];
  whoItIsFor: string;
  deviceType: 'browser' | 'phone' | 'hybrid';
  demoDurationLabel: string;
  isConcept?: boolean;
  sunshineConceptNote?: string;
  quoteDiscipline: string;
}

export const productsData: ProductItem[] = [
  {
    number: '01',
    slug: 'erp-system',
    name: 'ERP System',
    category: 'Enterprise Operations',
    summary:
      'Unified modules for finance, inventory, purchase orders, sales, HR, and management reporting.',
    features: [
      'General ledger, GST-ready receivables, and payables in one chart of accounts',
      'Multi-warehouse stock tracking with reorder thresholds and batch history',
      'End-to-end purchase orders linked directly to goods receipt and stock updates',
      'Sales order to invoice workflow with automated ledger posting',
      'Staff directory, payroll summaries, and role-based department approvals',
      'Monthly cash-flow, margin, and stock-aging reports exported to CSV or PDF',
    ],
    howItWorks: [
      {
        number: '01',
        title: 'Configure Ledgers & Warehouses',
        description:
          'Import existing item lists, tax slabs, vendor books, and department roles.',
      },
      {
        number: '02',
        title: 'Run Daily Transactions',
        description:
          'Teams issue purchase orders, receive stock, and raise invoices from one interface.',
      },
      {
        number: '03',
        title: 'Review Real-Time Reports',
        description:
          'Leadership tracks cash position, inventory turnover, and pending approvals cleanly.',
      },
    ],
    whoItIsFor:
      'Mid-sized distributors, manufacturers, and multi-branch Indian trading companies replacing disconnected accounting and stock spreadsheets.',
    deviceType: 'browser',
    demoDurationLabel: '24s · 6 scenes',
    quoteDiscipline: 'Custom Software',
  },
  {
    number: '02',
    slug: 'attendance-tracking',
    name: 'Attendance Tracking',
    category: 'Workforce & Biometrics',
    summary:
      'Biometric, face, and mobile check-in paired with shift rosters, leave approvals, and payroll export.',
    features: [
      'Syncs with biometric terminals, face-recognition devices, and geo-fenced mobile check-ins',
      'Flexible shift templates for factories, offices, and rotating field teams',
      'Self-service leave and regularization requests with manager approval trails',
      'Late-arrival, overtime, and compensatory-off rules calculated automatically',
      'One-click monthly attendance sheets formatted for Indian payroll systems',
    ],
    howItWorks: [
      {
        number: '01',
        title: 'Connect Terminals & Mobile App',
        description:
          'Link office biometric readers and enable verified GPS check-ins for field staff.',
      },
      {
        number: '02',
        title: 'Assign Shifts & Leave Rules',
        description:
          'Define branch timings, grace periods, holiday calendars, and approval hierarchies.',
      },
      {
        number: '03',
        title: 'Export Payroll-Ready Logs',
        description:
          'Close each month in minutes with reconciled attendance and overtime summaries.',
      },
    ],
    whoItIsFor:
      'Factories, retail chains, offices, and field-service organizations managing both on-site and remote personnel.',
    deviceType: 'hybrid',
    demoDurationLabel: '22s · 5 scenes',
    sunshineConceptNote:
      'Concept architecture suited to biometric and access-control hardware integrators such as SunShine Info.',
    quoteDiscipline: 'Custom Software',
  },
  {
    number: '03',
    slug: 'work-management',
    name: 'Work Management System',
    category: 'Project Delivery',
    summary:
      'Structured tasks, project boards, assignments, deadlines, approvals, and team workload dashboards.',
    features: [
      'Clean board and list views for tracking tasks across stages without clutter',
      'Clear ownership, priority tags, due dates, and dependency links per task',
      'Built-in review and sign-off gates before deliverables move to completion',
      'Automated deadline reminders and daily digest summaries for project leads',
      'Department workload visibility showing overdue, active, and completed work',
    ],
    howItWorks: [
      {
        number: '01',
        title: 'Structure Projects & Milestones',
        description:
          'Create project templates with standard task stages, owners, and target dates.',
      },
      {
        number: '02',
        title: 'Assign & Track Progress',
        description:
          'Team members update statuses, attach files, and submit work for approval.',
      },
      {
        number: '03',
        title: 'Monitor Team Capacity',
        description:
          'Managers spot bottlenecks early from a calm overview of active deliverables.',
      },
    ],
    whoItIsFor:
      'Engineering teams, agencies, and operations departments outgrowing scattered chat threads and status spreadsheets.',
    deviceType: 'browser',
    demoDurationLabel: '22s · 5 scenes',
    quoteDiscipline: 'Custom Software',
  },
  {
    number: '04',
    slug: 'service-amc-management',
    name: 'Service and AMC Management',
    category: 'Field Operations & Contracts',
    summary:
      'Support tickets, technician scheduling, annual maintenance contracts, and a self-service customer portal.',
    features: [
      'Central AMC registry tracking contract validity, asset serials, and visit quotas',
      'Ticket intake via customer portal, email, or WhatsApp with SLA countdowns',
      'Technician dispatch board with daily routes and mobile job checklists',
      'Timestamped installation/repair photos and digital customer handover signatures',
      'Automated 30-day and 7-day AMC renewal reminders before contracts lapse',
    ],
    howItWorks: [
      {
        number: '01',
        title: 'Register Client Sites & Contracts',
        description:
          'Record installed hardware, warranty periods, and preventive maintenance schedules.',
      },
      {
        number: '02',
        title: 'Dispatch Field Technicians',
        description:
          'Assign breakdown or preventive tickets to engineers with mobile site briefs.',
      },
      {
        number: '03',
        title: 'Close Tickets & Renew AMCs',
        description:
          'Share signed service reports in the client portal and trigger timely renewals.',
      },
    ],
    whoItIsFor:
      'Infrastructure, MEP, IT hardware, and security system installers managing recurring client sites.',
    deviceType: 'hybrid',
    demoDurationLabel: '24s · 5 scenes',
    sunshineConceptNote:
      'Concept designed for multi-site CCTV, EPABX, networking, and fire-safety service providers such as SunShine Info.',
    quoteDiscipline: 'Custom Software',
  },
  {
    number: '05',
    slug: 'visitor-access-management',
    name: 'Visitor and Access Management',
    category: 'Facility Security',
    summary:
      'Pre-registration, digital check-in, host approvals, printed or QR passes, and audit-ready entry logs.',
    features: [
      'Tablet or QR-based visitor registration capturing name, photo, and ID verification',
      'Instant host notification for one-tap approval before gate entry',
      'Time-bound QR or printed visitor passes scoped to specific zones or floors',
      'Contractor, vendor, and vehicle movement registers kept searchable',
      'Real-time muster list and exportable compliance audit logs',
    ],
    howItWorks: [
      {
        number: '01',
        title: 'Check In at Reception or Gate',
        description:
          'Visitors scan a desk QR or enter details with security personnel in seconds.',
      },
      {
        number: '02',
        title: 'Host Approves Entry',
        description:
          'The host confirms the visit from desktop or phone, issuing a timed pass.',
      },
      {
        number: '03',
        title: 'Track & Audit Logs',
        description:
          'Security teams monitor active guests on premises and archive departure records.',
      },
    ],
    whoItIsFor:
      'Corporate offices, industrial plants, schools, hospitals, and gated campuses replacing paper visitor registers.',
    deviceType: 'hybrid',
    demoDurationLabel: '22s · 5 scenes',
    quoteDiscipline: 'Custom Software',
  },
  {
    number: '06',
    slug: 'cctv-security-monitoring',
    name: 'CCTV and Security Monitoring Dashboard',
    category: 'Surveillance Telemetry (Concept)',
    summary:
      'Unified camera uptime status, NVR storage health, sensor alerts, and structured incident logs.',
    features: [
      'Live online/offline health matrix across NVR recorders and IP camera zones',
      'Storage retention indicators flagging hard-drive or recording gaps early',
      'Consolidated alert feed for motion, perimeter intrusion, and fire-panel triggers',
      'Timestamped incident logging with technician dispatch notes and resolution status',
      'Multi-branch overview built for facility managers and security supervisors',
    ],
    howItWorks: [
      {
        number: '01',
        title: 'Connect Site NVRs & Sensors',
        description:
          'Poll branch recorders and alarm panels for lightweight heartbeat telemetry.',
      },
      {
        number: '02',
        title: 'Detect & Triage Alerts',
        description:
          'Surface offline cameras, storage warnings, or perimeter events in priority order.',
      },
      {
        number: '03',
        title: 'Log Incidents & Dispatch',
        description:
          'Record verified incidents and route hardware faults straight to maintenance teams.',
      },
    ],
    whoItIsFor:
      'Multi-branch enterprises, campuses, and surveillance integrators seeking a unified health and incident command view.',
    deviceType: 'browser',
    demoDurationLabel: '22s · 5 scenes',
    isConcept: true,
    sunshineConceptNote:
      'Concept dashboard tailored for surveillance and fire-safety integrators such as SunShine Info (not a claimed past deployment).',
    quoteDiscipline: 'Custom Software',
  },
  {
    number: '07',
    slug: 'inventory-billing',
    name: 'Inventory and Billing',
    category: 'Commerce & GST',
    summary:
      'Real-time stock control, itemized quotations, GST-compliant invoicing, and payment tracking.',
    features: [
      'SKU catalogue with HSN/SAC codes, tax rates, and multi-godown stock balances',
      'Convert approved quotations directly into delivery challans and GST tax invoices',
      'PDF invoice generation with company branding, bank details, and UPI QR support',
      'Partial payment tracking, credit notes, and overdue receivable reminders',
      'GSTR-1 and item-wise margin summaries ready for monthly filing',
    ],
    howItWorks: [
      {
        number: '01',
        title: 'Set Up Items & Tax Rules',
        description:
          'Import products, HSN codes, opening stock balances, and customer price tiers.',
      },
      {
        number: '02',
        title: 'Quote & Bill in One Flow',
        description:
          'Issue clean estimates and convert accepted quotes to GST invoices with one click.',
      },
      {
        number: '03',
        title: 'Reconcile Stock & Payments',
        description:
          'Watch inventory deduct automatically and track settled versus pending dues.',
      },
    ],
    whoItIsFor:
      'Wholesalers, hardware suppliers, retail outlets, and B2B traders across India.',
    deviceType: 'browser',
    demoDurationLabel: '22s · 5 scenes',
    quoteDiscipline: 'Custom Software',
  },
  {
    number: '08',
    slug: 'customer-portal-crm',
    name: 'Customer Portal and CRM',
    category: 'Sales & Client Retention',
    summary:
      'Lead pipelines, scheduled follow-ups, quotation tracking, and complete customer interaction history.',
    features: [
      'Capture inquiries from website forms, WhatsApp, and phone calls into one pipeline',
      'Daily follow-up queue ensuring no active prospect goes unanswered',
      'Track quotation versions, revisions, and win/loss status per account',
      'Client portal view giving customers access to quotes, invoices, and project history',
      'Complete chronological timeline of calls, emails, site visits, and notes',
    ],
    howItWorks: [
      {
        number: '01',
        title: 'Capture & Qualify Leads',
        description:
          'Route website and direct inquiries automatically to the right account owner.',
      },
      {
        number: '02',
        title: 'Follow Up & Share Quotes',
        description:
          'Send proposals, log call outcomes, and keep next-step dates visible.',
      },
      {
        number: '03',
        title: 'Maintain Long-Term Accounts',
        description:
          'Give repeat buyers a clean portal for past orders, documents, and renewals.',
      },
    ],
    whoItIsFor:
      'B2B service companies, integrators, and sales teams seeking disciplined follow-ups and transparent client records.',
    deviceType: 'browser',
    demoDurationLabel: '22s · 5 scenes',
    quoteDiscipline: 'Custom Software',
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return productsData.find((p) => p.slug === slug);
}
