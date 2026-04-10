<template>
  <div class="app-container">
    <!-- Left panel -->
    <div class="left-panel">
      <button class="history-btn" @click="toggleHistory">History</button>
    </div>
    <div class="history">
      <!-- History panel -->
      <HistorySidebar v-if="showHistory" />
    </div>
    <!-- Map -->
    <div class="map">
      <MapComponent :showMarkers="showHistory" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useStore } from "vuex";
import MapComponent from "./components/MapComponent.vue";
import HistorySidebar from "./components/HistorySidebar.vue";

const showHistory = ref(false);
const store = useStore();

// Load history ON PAGE LOAD
onMounted(() => {
  store.dispatch("fetchLocations");
});

function toggleHistory() {
  showHistory.value = !showHistory.value;
}
</script>
<style>
.app-container {
  display: flex;
}
.left-panel {
  width: 300px;
  height: 780px;
  padding: 10px;
  background: #f5f7fa;
  border-right: 1px solid #ddd;

  display: flex;
  flex-direction: column; /* vertical layout */
}
.map {
  width: 100%;
}
.history-btn {
  width: 100%;
  padding: 10px;
  font-size: 14px;
  cursor: pointer;
}
</style>
