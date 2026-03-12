import Demat from '../assets/images/Demat_1.png'; 
import insurance from '../assets/images/insurance_1.png'; 
import mf from '../assets/images/mf_1.png'; 
import nps from '../assets/images/Demat_1.png'; 
export function useNavData() {
  const NAV = [
    {
      group: 'Operational Suites',
      links: [
        {
          id: 'dp', label: 'DP', icon: Demat, desc: 'Data Platform',
          sections: [
            { 
              title: 'DP Entry', 
              links: [
                { t: 'Data Ingestion', i: '🎣', path: 'DpReports', slug: 'data-ingestion' },
                { t: 'Connector Studio', i: '⚡', path: 'http://localhost:5174', slug: 'connector-studio' },
                { t: 'Manual Feed', i: '📦', path: 'dp/entry/ManualFeed', slug: 'manual-feed' },
                { t: 'Bulk Upload', i: '📁', path: 'dp/entry/BulkUpload', slug: 'bulk-upload' },
                { t: 'Entry Validator', i: '✅', path: 'dp/entry/EntryValidator', slug: 'entry-validator' },
              ]
            },
            { 
              title: 'DP Reports', 
              links: [
                { t: 'Pipeline Health', i: '📊', path: 'dp/reports/PipelineHealth', slug: 'pipeline-health' },
                { t: 'Latency Analytics', i: '⏱️', path: 'dp/reports/LatencyAnalytics', slug: 'latency-analytics' },
                { t: 'Quality Score', i: '⭐', path: 'dp/reports/QualityScore', slug: 'quality-score' },
                { t: 'System Util', i: '🏗️', path: 'dp/reports/SystemUtil', slug: 'system-util' },
                { t: 'Security Log', i: '🛡️', path: 'dp/reports/SecurityLog', slug: 'security-log' },
              ]
            },
          ],
        },
        {
          id: 'insurance', label: 'INSURANCE', icon: insurance, desc: 'Project Intelligence',
          sections: [
            { 
              title: 'Agile Planning', 
              links: [
                { t: 'Backlog', i: '📋', path: 'pmi/planning/Backlog', slug: 'backlog' },
                { t: 'Sprint Planner', i: '🗓️', path: 'pmi/planning/SprintPlanner', slug: 'sprint-planner' },
                { t: 'OKR Tracker', i: '🎯', path: 'pmi/planning/OkrTracker', slug: 'okr-tracker' },
                { t: 'Scrum Board', i: '🔀', path: 'pmi/planning/ScrumBoard', slug: 'scrum-board' },
              ]
            },
            { 
              title: 'Execution MI', 
              links: [
                { t: 'Velocity', i: '📉', path: 'pmi/execution/Velocity', slug: 'velocity' },
                { t: 'Resource Load', i: '👥', path: 'pmi/execution/ResourceLoad', slug: 'resource-load' },
                { t: 'Health Check', i: '🌡️', path: 'pmi/execution/HealthCheck', slug: 'health-check' },
                { t: 'Critical Path', i: '🚧', path: 'pmi/execution/CriticalPath', slug: 'critical-path' },
              ]
            },
          ],
        },
        {
          id: 'nps', label: 'NPS', icon: nps, desc: 'Sales Master Data',
          sections: [
            { 
              title: 'Lead Mgmt', 
              links: [
                { t: 'Lead Capture', i: '🎣', path: 'smd/leads/LeadCapture', slug: 'lead-capture' },
                { t: 'Lead Scoring', i: '⭐', path: 'smd/leads/LeadScoring', slug: 'lead-scoring' },
                { t: 'Pipeline View', i: '🔀', path: 'smd/leads/PipelineView', slug: 'pipeline-view' },
              ]
            },
            { 
              title: 'Campaigns', 
              links: [
                { t: 'Email Campaigns', i: '📧', path: 'smd/campaigns/EmailCampaigns', slug: 'email-campaigns' },
                { t: 'Accounts', i: '🏢', path: 'smd/campaigns/Accounts', slug: 'accounts' },
                { t: 'Deal Manager', i: '💼', path: 'smd/campaigns/DealManager', slug: 'deal-manager' },
              ]
            },
          ],
        },
      ],
    },
    {
      group: 'System Tools',
      links: [
        {
          id: 'MF', label: 'Mutual Fund', icon: mf, desc: 'Identity & Access',
          sections: [
            { 
              title: 'Users & Roles', 
              links: [
                { t: 'User Directory', i: '👤', path: 'sys/auth/UserDirectory', slug: 'user-directory' },
                { t: 'Role Manager', i: '🎭', path: 'sys/auth/RoleManager', slug: 'role-manager' },
                { t: 'Permissions', i: '🔑', path: 'sys/auth/Permissions', slug: 'permissions' },
              ]
            },
          ],
        },
      ],
    },
  ]

  const allLinks = NAV.flatMap(g => g.links)
  const findById = (id) => allLinks.find(l => l.id === id)

  return { NAV, allLinks, findById }
}