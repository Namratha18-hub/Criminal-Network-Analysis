import api from './api'

export const investigatorService = {
  getCases: async (params = {}) => {
    const { data } = await api.get('/investigator/cases', { params })
    return data
  },
  getCaseById: async (id) => {
    const { data } = await api.get(`/investigator/cases/${id}`)
    return data
  },
  addCaseUpdate: async (id, payload) => {
    const { data } = await api.post(`/investigator/cases/${id}/updates`, payload)
    return data
  },
  updateCaseStatus: async (id, payload) => {
    const { data } = await api.put(`/investigator/cases/${id}/status`, payload)
    return data
  },
}
