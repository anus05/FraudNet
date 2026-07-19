import client from './client'
import { useAuthStore } from '../store/authStore'

export const login = async (username, password) => {
  try {
    const response = await client.post('/auth/login', { username, password })
    const { token, user } = response.data
    // Update store state
    useAuthStore.getState().setAuth(token, user)
    return { success: true, user }
  } catch (error) {
    console.error('Authentication error:', error)
    const errorMsg = error.response?.data?.message || 'Invalid username or password'
    return { success: false, error: errorMsg }
  }
}

export const logout = () => {
  useAuthStore.getState().clearAuth()
}
