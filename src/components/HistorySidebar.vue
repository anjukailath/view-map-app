<template>
  <div class="history-panel">
    <h4>Past Locations</h4>

    <ul class="location-list">
      <li v-for="loc in locations" :key="loc.id" class="location-item">
        {{ loc.address }}
      </li>
    </ul>

    <button class="clear-btn" @click="clearAll">Clear All</button>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useStore } from "vuex";

const store = useStore();
const locations = computed(() => store.getters.allLocations);

function clearAll() {
  store.dispatch("clearLocations");
}
</script>

<style scoped>
.history-panel {
  padding: 10px;
  height: 780px;
  overflow-y: auto;
}

.location-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.location-item {
  background: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 12px 14px;
  margin-bottom: 10px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  transition: all 0.2s ease;
}

/* Hover effect */
.location-item:hover {
  background: #f5f7fa;
  border-color: #cfd8dc;
  transform: translateY(-1px);
}

.clear-btn {
  width: 100%;
  padding: 10px;
  background: #337ab7;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  margin-top: 10px;
}
</style>
