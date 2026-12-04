<template>
  <div>
    <table>
      <thead>
        <tr>
          <th>Ticket ID</th>
          <th>Title</th>
          <th>Status</th>
          <th>Created at</th>
          <th>Updated at</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="ticket in ticketStore.tickets" :key="ticket.id">
          <td>{{ ticket.id }}</td>
          <td>{{ ticket.title }}</td>
          <td>{{ formatStatus(ticket.status) }}</td>
          <td>{{ formatDate(ticket.created_at) }}</td>
          <td>{{ formatDate(ticket.updated_at) }}</td>
        </tr>
      </tbody>
    </table>

    <div class="pagination">
      <button @click="currentPage--; ticketStore.fetchTickets(currentPage)" :disabled="currentPage == 1">← Previous</button>
      <span class="pagination-display">Page {{ currentPage }}</span>
      <button @click="currentPage++; ticketStore.fetchTickets(currentPage)" :disabled="currentPage >= ticketStore.totalPages">Next →</button>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useTicketStore } from '../stores/ticket'
import { formatDate } from '../utils/dateFormatter'
import { formatStatus } from '../utils/statusFormatter'

const ticketStore = useTicketStore()
const currentPage = ref(1)

onMounted(() => {
  ticketStore.fetchTickets()
})
</script>

<style scoped>
table {
  width: 100%;
  border-collapse: collapse;
}

th {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

td {
  padding: 12px;
  border-bottom: 1px solid #ddd;
}

.pagination {
  margin-top: 20px;
  display: flex;
  gap: 10px;
  justify-content: center;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}

.pagination-display {
  padding: 8px;
}
</style>