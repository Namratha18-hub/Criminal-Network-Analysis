import api from './api'

export const allocatorService = {
  getSummary: async () => {
    const { data } = await api.get('/allocator/summary')
    return data
  },
  uploadFir: async (payload, onUploadProgress) => {
    const { data } = await api.post('/allocator/firs', payload, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress,
    })
    return data
  },
  getFirs: async (params = {}) => {
    const { data } = await api.get('/allocator/firs', { params })
    return data
  },
  getUnassigned: async () => {
    const { data } = await api.get('/allocator/unassigned')
    return data
  },
  getAllocated: async () => {
    const { data } = await api.get('/allocator/allocated')
    return data
  },
  getInvestigators: async () => {
    const { data } = await api.get('/allocator/investigators')
    return data
  },
  allocate: async (payload) => {
    const { data } = await api.post('/allocator/allocate', payload)
    return data
  },
  reallocate: async (id, payload) => {
    const { data } = await api.put(`/allocator/cases/${id}/reallocate`, payload)
    return data
  },
}
