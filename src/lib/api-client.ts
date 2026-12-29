import type { AxiosError } from 'axios'
import axios from 'axios'

export class ApiError extends Error {
  status: number | null

  constructor(message: string, status: number | null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export const apiClient = axios.create({
  baseURL: '/api',
  withCredentials: true,
  timeout: 10_000,
  headers: { Accept: 'application/json' },
})

apiClient.interceptors.response.use(undefined, (error: AxiosError) =>
  Promise.reject(new ApiError(error.message, error.response?.status ?? null)),
)
