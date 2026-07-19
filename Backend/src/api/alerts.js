import client from './client'

export const getAlerts = async () => {
  try {
    const response = await client.get('/alerts')
    return { success: true, data: response.data }
  } catch (error) {
    console.error('Failed to fetch alerts:', error)
    return { success: false, error: 'Could not load fraud alerts' }
  }
}

export const updateAlertFeedback = async (alertId, status) => {
  try {
    const response = await client.post(`/alerts/${alertId}/feedback`, { status })
    return { success: true, data: response.data }
  } catch (error) {
    console.error(`Failed to submit feedback for alert ${alertId}:`, error)
    return { success: false, error: 'Failed to record action' }
  }
}
