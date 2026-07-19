import axios from 'axios'
import { useAuthStore } from '../store/authStore'

const client = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
})

// Request interceptor to attach JWT in-memory token
client.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// High-fidelity presentation mock data (matching slide deck personas, tools, and stats)
const mockUser = {
  id: 'RK-2026',
  name: 'Ravi Kumar',
  role: 'Fraud Operations Analyst',
  department: 'APAC Fraud Operations Team',
  avatar: 'RK',
  experience: '6 yrs exp',
  dailyGoal: '200+ alerts/day',
  realFraudRate: '~30%',
}

const mockAlerts = [
  {
    id: 'TXN-9824-A',
    timestamp: '2026-07-09T11:02:15Z',
    severity: 'critical',
    status: 'pending',
    riskScore: 98,
    amount: 142500.00,
    sourceAccount: 'ACC-4491-1102 (Ravi K.)',
    destAccount: 'ACC-8812-4091 (Mule Hub A)',
    fraudType: 'Coordinated Ring Fraud',
    description: 'Rapid multi-hop funds transit detected. Account connected to a known money mule cluster via 2-hop neighborhood.',
    deviceDetails: 'Device: Apple iPhone 15 Pro | OS: iOS 19.1 | IP: 103.45.12.88 (Moscow proxy check failed)',
    gnnExplanation: {
      nodes: [
        { id: 'ACC-4491-1102', label: 'ACC-4491 (Source)', type: 'source', risk: 35 },
        { id: 'ACC-8812-4091', label: 'ACC-8812 (Mule Hub A)', type: 'mule', risk: 98 },
        { id: 'ACC-0912-3382', label: 'ACC-0912 (Associate B)', type: 'mule', risk: 84 },
        { id: 'ACC-7712-9982', label: 'ACC-7712 (Mule C)', type: 'mule', risk: 79 },
        { id: 'ACC-1102-7749', label: 'ACC-1102 (Cash Out Point)', type: 'cashout', risk: 95 },
      ],
      edges: [
        { source: 'ACC-4491-1102', target: 'ACC-8812-4091', label: 'Transfer $142,500' },
        { source: 'ACC-0912-3382', target: 'ACC-8812-4091', label: 'Transfer $35,000' },
        { source: 'ACC-7712-9982', target: 'ACC-8812-4091', label: 'Transfer $48,000' },
        { source: 'ACC-8812-4091', target: 'ACC-1102-7749', label: 'Split Transfer $220,000' },
      ],
    },
    shapValues: [
      { feature: 'Graph PageRank Metric', value: 92, impact: 'high', desc: 'Highly central node in transaction ring' },
      { feature: 'Neighbor Average Risk Score', value: 87, impact: 'high', desc: 'Connected to 3 verified mule accounts' },
      { feature: 'Geographic Distance / Velocity', value: 72, impact: 'medium', desc: 'IP location shift of 4000km in 5 minutes' },
      { feature: 'Transaction Amount vs Normal', value: 58, impact: 'medium', desc: '14.5x higher than average transaction' },
      { feature: 'Device Fingerprint Variance', value: 25, impact: 'low', desc: 'New OS build used on existing account' },
    ],
  },
  {
    id: 'TXN-7731-B',
    timestamp: '2026-07-09T10:48:32Z',
    severity: 'high',
    status: 'pending',
    riskScore: 84,
    amount: 52000.00,
    sourceAccount: 'ACC-7712-9982 (S. Patel)',
    destAccount: 'ACC-0912-3382 (Associate B)',
    fraudType: 'Account Takeover (ATO)',
    description: 'Sudden high-value transfer immediately following password reset and MFA credential swap.',
    deviceDetails: 'Device: OnePlus 12 | OS: Android 16 | IP: 198.162.45.10 (VPN Detected)',
    gnnExplanation: {
      nodes: [
        { id: 'ACC-7712-9982', label: 'ACC-7712 (S. Patel)', type: 'source', risk: 84 },
        { id: 'ACC-0912-3382', label: 'ACC-0912 (Associate B)', type: 'mule', risk: 80 },
        { id: 'ACC-3312-9090', label: 'ACC-3312 (Trusted Merchant)', type: 'standard', risk: 5 },
      ],
      edges: [
        { source: 'ACC-7712-9982', target: 'ACC-0912-3382', label: 'Transfer $52,000' },
        { source: 'ACC-7712-9982', target: 'ACC-3312-9090', label: 'Avg Monthly Spend $400' },
      ],
    },
    shapValues: [
      { feature: 'Credential Change Velocity', value: 95, impact: 'high', desc: 'Transaction within 2 mins of MFA swap' },
      { feature: 'Device IP Anomaly', value: 78, impact: 'high', desc: 'First time using VPN IP for transfer' },
      { feature: 'Destination Node Risk', value: 65, impact: 'medium', desc: 'Recipient account has high deposit velocity' },
      { feature: 'Outbound Amount Ratio', value: 40, impact: 'low', desc: 'Transferred 90% of available account balance' },
    ],
  },
  {
    id: 'TXN-1102-C',
    timestamp: '2026-07-09T10:15:00Z',
    severity: 'medium',
    status: 'confirmed',
    riskScore: 68,
    amount: 18500.00,
    sourceAccount: 'ACC-9921-8843 (M. Gomez)',
    destAccount: 'ACC-4491-1102 (Ravi K.)',
    fraudType: 'Structured Smurfing',
    description: 'Repeated sub-threshold deposits from multiple disjoint accounts, aggregating to higher volumes.',
    deviceDetails: 'Device: Chrome Browser | OS: Windows 11 | IP: 49.37.199.11',
    gnnExplanation: {
      nodes: [
        { id: 'ACC-9921-8843', label: 'ACC-9921 (M. Gomez)', type: 'source', risk: 68 },
        { id: 'ACC-4491-1102', label: 'ACC-4491 (Source)', type: 'mule', risk: 42 },
        { id: 'ACC-6612-4432', label: 'ACC-6612 (Associate D)', type: 'source', risk: 55 },
      ],
      edges: [
        { source: 'ACC-9921-8843', target: 'ACC-4491-1102', label: 'Transfer $9,250' },
        { source: 'ACC-6612-4432', target: 'ACC-4491-1102', label: 'Transfer $9,250' },
      ],
    },
    shapValues: [
      { feature: 'Inbound Structural Degree', value: 74, impact: 'high', desc: 'High fan-in from independent accounts' },
      { feature: 'Round Number Transactions', value: 60, impact: 'medium', desc: 'Identical amount structures ($9,250)' },
      { feature: 'Time Proximity delta', value: 55, impact: 'medium', desc: 'Transfers executed within 12 seconds' },
    ],
  },
  {
    id: 'TXN-3382-D',
    timestamp: '2026-07-09T09:30:45Z',
    severity: 'low',
    status: 'dismissed',
    riskScore: 32,
    amount: 4200.00,
    sourceAccount: 'ACC-8832-1104 (J. Doe)',
    destAccount: 'ACC-3312-9090 (Trusted Merchant)',
    fraudType: 'Mismatched Billing Profile',
    description: 'Transaction flagged due to travel status discrepancy. Legitimate user confirmation received.',
    deviceDetails: 'Device: Apple iPad Pro | OS: iPadOS 19.0 | IP: 88.24.19.141 (Roaming IP)',
    gnnExplanation: {
      nodes: [
        { id: 'ACC-8832-1104', label: 'ACC-8832 (J. Doe)', type: 'source', risk: 32 },
        { id: 'ACC-3312-9090', label: 'ACC-3312 (Trusted Merchant)', type: 'standard', risk: 5 },
      ],
      edges: [
        { source: 'ACC-8832-1104', target: 'ACC-3312-9090', label: 'Purchase $4,200' },
      ],
    },
    shapValues: [
      { feature: 'Billing Country Mismatch', value: 50, impact: 'medium', desc: 'Card used in UK with US billing address' },
      { feature: 'Merchant Category Risk', value: 15, impact: 'low', desc: 'High-risk electronics merchant' },
    ],
  },
]

// Custom mock response mapper
const getMockResponse = (config) => {
  const url = config.url
  const method = config.method.toLowerCase()

  // 1. Authentication Login
  if (url === '/auth/login' && method === 'post') {
    const { username, password } = JSON.parse(config.data)
    if (username && password) {
      return {
        status: 200,
        data: {
          token: 'mock-jwt-token-xyz-123456789-umbrella-corp',
          user: mockUser,
        },
      }
    } else {
      return {
        status: 400,
        data: { message: 'Username and password are required' },
      }
    }
  }

  // 2. Alerts List
  if (url === '/alerts' && method === 'get') {
    return {
      status: 200,
      data: mockAlerts,
    }
  }

  // 3. Update Feedback
  if (url.match(/^\/alerts\/[^/]+\/feedback$/) && method === 'post') {
    const alertId = url.split('/')[2]
    const { status } = JSON.parse(config.data)
    // Find alert in our local memory to make it reactive for presentation
    const alertIndex = mockAlerts.findIndex(a => a.id === alertId)
    if (alertIndex !== -1) {
      mockAlerts[alertIndex].status = status
    }
    return {
      status: 200,
      data: { success: true, message: `Feedback updated to ${status} for ${alertId}` },
    }
  }

  // Default 404
  return {
    status: 404,
    data: { message: 'Not found in mock DB' },
  }
}

// Interceptor to handle connection failures and serve high-fidelity mock data
client.interceptors.response.use(
  (response) => response,
  (error) => {
    // Check if network error (e.g. backend server not running on localhost:8000)
    const isNetworkError = !error.response || error.code === 'ERR_NETWORK' || error.message.includes('Network Error')
    const is500Or404 = error.response && (error.response.status === 404 || error.response.status >= 500)

    if (isNetworkError || is500Or404) {
      console.warn('Backend server unreachable or returned error. Falling back to high-fidelity presentation mock data.', error)
      try {
        const mockRes = getMockResponse(error.config)
        if (mockRes.status === 200) {
          return Promise.resolve(mockRes)
        }
        return Promise.reject({
          response: {
            status: mockRes.status,
            data: mockRes.data
          }
        })
      } catch (mockError) {
        console.error('Error generating mock response:', mockError)
      }
    }
    return Promise.reject(error)
  }
)

export default client
export { mockAlerts, mockUser }
