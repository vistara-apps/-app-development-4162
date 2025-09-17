import { subDays, subHours, subMinutes } from 'date-fns'

export const mockServices = [
  {
    service_id: 'svc-001',
    name: 'API Gateway',
    description: 'Main API gateway handling all external requests',
    owner_team: 'Platform Team',
    status: 'healthy',
    uptime: 99.8
  },
  {
    service_id: 'svc-002',
    name: 'User Service',
    description: 'User authentication and management service',
    owner_team: 'Identity Team',
    status: 'warning',
    uptime: 98.5
  },
  {
    service_id: 'svc-003',
    name: 'Payment Processor',
    description: 'Handles all payment transactions',
    owner_team: 'Commerce Team',
    status: 'critical',
    uptime: 95.2
  },
  {
    service_id: 'svc-004',
    name: 'Analytics Engine',
    description: 'Real-time analytics and reporting',
    owner_team: 'Data Team',
    status: 'healthy',
    uptime: 99.9
  }
]

export const mockAlerts = [
  {
    alert_id: 'alert-001',
    service_id: 'svc-003',
    timestamp: subMinutes(new Date(), 15),
    severity: 'critical',
    status: 'active',
    description: 'Payment Processor experiencing high error rate (12.5%)',
    assigned_user: 'sarah.chen@company.com',
    runbook_id: 'rb-001'
  },
  {
    alert_id: 'alert-002',
    service_id: 'svc-002',
    timestamp: subHours(new Date(), 2),
    severity: 'warning',
    status: 'acknowledged',
    description: 'User Service response time increased by 45%',
    assigned_user: 'mike.torres@company.com',
    runbook_id: 'rb-002'
  },
  {
    alert_id: 'alert-003',
    service_id: 'svc-001',
    timestamp: subHours(new Date(), 6),
    severity: 'info',
    status: 'resolved',
    description: 'API Gateway traffic spike detected - auto-scaled successfully',
    assigned_user: null,
    runbook_id: null
  }
]

export const mockRunbooks = [
  {
    runbook_id: 'rb-001',
    title: 'Payment Processor High Error Rate',
    description: 'Steps to diagnose and resolve payment processing issues',
    trigger_conditions: 'error_rate > 10% for 5 minutes',
    steps: [
      'Check payment gateway connection status',
      'Verify database connection pool health',
      'Review recent deployments for breaking changes',
      'Scale payment processor instances if needed',
      'Contact payment provider if issues persist'
    ]
  },
  {
    runbook_id: 'rb-002',
    title: 'User Service Performance Degradation',
    description: 'Troubleshooting steps for user service slowdowns',
    trigger_conditions: 'response_time > 2s for 10 minutes',
    steps: [
      'Check CPU and memory utilization',
      'Review database query performance',
      'Examine cache hit rates',
      'Look for memory leaks in application logs',
      'Consider horizontal scaling'
    ]
  }
]

export const mockCostData = [
  { date: subDays(new Date(), 30), amount: 12500, category: 'Compute' },
  { date: subDays(new Date(), 29), amount: 13200, category: 'Compute' },
  { date: subDays(new Date(), 28), amount: 11800, category: 'Compute' },
  { date: subDays(new Date(), 27), amount: 14500, category: 'Compute' },
  { date: subDays(new Date(), 26), amount: 13100, category: 'Compute' },
  { date: subDays(new Date(), 25), amount: 12900, category: 'Compute' },
  { date: subDays(new Date(), 24), amount: 15200, category: 'Compute' }, // Anomaly
  { date: subDays(new Date(), 23), amount: 13400, category: 'Compute' },
  { date: subDays(new Date(), 22), amount: 12700, category: 'Compute' },
  { date: subDays(new Date(), 21), amount: 13000, category: 'Compute' }
]

export const mockMetrics = {
  'svc-001': {
    cpu: [
      { timestamp: subHours(new Date(), 12), value: 35 },
      { timestamp: subHours(new Date(), 11), value: 42 },
      { timestamp: subHours(new Date(), 10), value: 38 },
      { timestamp: subHours(new Date(), 9), value: 45 },
      { timestamp: subHours(new Date(), 8), value: 52 },
      { timestamp: subHours(new Date(), 7), value: 48 },
      { timestamp: subHours(new Date(), 6), value: 65 },
      { timestamp: subHours(new Date(), 5), value: 58 },
      { timestamp: subHours(new Date(), 4), value: 42 },
      { timestamp: subHours(new Date(), 3), value: 38 },
      { timestamp: subHours(new Date(), 2), value: 35 },
      { timestamp: subHours(new Date(), 1), value: 32 }
    ],
    memory: [
      { timestamp: subHours(new Date(), 12), value: 68 },
      { timestamp: subHours(new Date(), 11), value: 72 },
      { timestamp: subHours(new Date(), 10), value: 70 },
      { timestamp: subHours(new Date(), 9), value: 75 },
      { timestamp: subHours(new Date(), 8), value: 78 },
      { timestamp: subHours(new Date(), 7), value: 82 },
      { timestamp: subHours(new Date(), 6), value: 85 },
      { timestamp: subHours(new Date(), 5), value: 80 },
      { timestamp: subHours(new Date(), 4), value: 76 },
      { timestamp: subHours(new Date(), 3), value: 73 },
      { timestamp: subHours(new Date(), 2), value: 70 },
      { timestamp: subHours(new Date(), 1), value: 68 }
    ]
  }
}