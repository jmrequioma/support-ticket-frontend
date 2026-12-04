<template>
  <div class="container">
    <h1>Ticket tracker</h1>
    <TicketTable />
  </div>
</template>

<script setup>
import TicketTable from '../components/TicketTable.vue'
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem;
}
</style>