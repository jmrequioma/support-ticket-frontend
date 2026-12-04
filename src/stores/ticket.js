import { ref } from 'vue'
import { defineStore } from 'pinia'
import { getTickets } from '../api/ticketService'

export const useTicketStore = defineStore('ticket', () => {
  const tickets = ref([])
  const totalPages = ref(1)

  const fetchTickets = async (page = 1) => {
    const data = await getTickets(page)
    tickets.value = data.data
    totalPages.value = data.pagination.totalPages
  }

  return { tickets, totalPages, fetchTickets }
})
