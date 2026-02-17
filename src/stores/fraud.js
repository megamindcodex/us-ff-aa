import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useFraudStore = defineStore('fraud', () => {
  // State
  const reports = ref([])
  const currentCase = ref(null)
  const isDrawerOpen = ref(true) // Sidebar default open on desktop
  const loading = ref(false)

  // Actions
  function toggleDrawer() {
    isDrawerOpen.value = !isDrawerOpen.value
  }

  function setDrawer(state) {
    isDrawerOpen.value = state
  }

  async function submitReport(reportData) {
    loading.value = true

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    const newCaseId = `NDA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`

    const newReport = {
      id: newCaseId,
      ...reportData,
      status: 'Submitted',
      submittedAt: new Date().toISOString(),
      timeline: [
        {
          status: 'Submitted',
          date: new Date().toISOString(),
          note: 'Report received by NDAFRB system.',
        },
      ],
    }

    reports.value.push(newReport)

    // Set as the current case for the tracking view
    currentCase.value = newReport

    loading.value = false
    return newCaseId
  }

  function findCase(caseId) {
    loading.value = true
    // Simulate delay
    setTimeout(() => {
      const found = reports.value.find((r) => r.id === caseId)
      currentCase.value = found || null
      loading.value = false
    }, 500)
  }

  return {
    reports,
    currentCase,
    isDrawerOpen,
    loading,
    toggleDrawer,
    setDrawer,
    submitReport,
    findCase,
  }
})
