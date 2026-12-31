import axios from 'axios'

// Configured from VITE_API_BASE_URL so the target backend can be swapped per
// environment (local dev, docker-compose, deployed) without a code change.
// See .env.example for the expected variable name.
const baseURL = import.meta.env.VITE_API_BASE_URL ?? 'https://sales-ai-backend-7474655874185927.aws.databricksapps.com'
const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  timeout: 10000,
})
  
export default apiClient
