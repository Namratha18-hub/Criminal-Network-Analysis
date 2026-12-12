import api from './api'

export const supervisorService = {
  getSummary: async () => {
    const { data } = await api.get('/supervisor/summary')
    return data
  },
  getInvestigators: async () => {
    const { data } = await api.get('/supervisor/investigators')
    return data
  },
  getCases: async (params = {}) => {
    const { data } = await api.get('/supervisor/cases', { params })
    return data
  },
  getActivity: async () => {
    const { data } = await api.get('/supervisor/activity')
    return data
  },
  getAudit: async () => {
    const { data } = await api.get('/supervisor/audit')
    return data
  },
  verifyAudit: async () => {
    const { data } = await api.get('/supervisor/audit/verify')
    return data
  },
}
