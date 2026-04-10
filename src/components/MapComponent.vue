<template>
  <GMapMap
    style="width: 100%; height: 800px"
    :center="center"
    :zoom="15"
    :clickable="true"
    :options="{
      zoomControl: true,
      mapTypeControl: true,
      streetViewControl: true,
      fullscreenControl: true,
    }"
    @click="onMapClick"
  >
    <GMapMarker :position="markerPosition">
      <GMapInfoWindow
        :position="markerPosition"
        :opened="infoWindowOpen"
        :headerDisabled="true"
        @closeclick="onInfoClose"
      >
        <div class="info-window">
          <p class="address">{{ address }}</p>
        </div>
      </GMapInfoWindow>
    </GMapMarker>
  </GMapMap>
</template>

<script setup>
import { ref } from "vue";
import { useStore } from "vuex";

const store = useStore();

const center = ref({ lat: -33.85668, lng: 151.21523 });
const markerPosition = ref(null);
const address = ref("");
const infoWindowOpen = ref(false);
console.log(infoWindowOpen.value);

function onMapClick(event) {
  const lat = event.latLng.lat();
  const lng = event.latLng.lng();
  markerPosition.value = { lat, lng };
  infoWindowOpen.value = true;
  console.log(infoWindowOpen.value);

  //Reverse Geocode
  const geocoder = new window.google.maps.Geocoder();
  geocoder.geocode({ location: { lat, lng } }, (results, status) => {
    if (status === "OK" && results[0]) {
      console.log(results[0]);

      address.value = results[0].formatted_address;
      console.log("Selected Address:", address.value);
      // Save to Vuex
      store.dispatch("saveLocation", { lat, lng, address: address.value });
    }
  });
}
</script>

<style scoped>
.location-details {
  font-size: 14px;
  font-weight: bold;
}

.info-window {
  max-width: 260px;
  padding: 10px 12px;
  font-family: Arial, sans-serif;
}

.info-window .address {
  font-size: 13px;
  color: #5f6368;
  line-height: 1.4;
  margin-bottom: 10px;
}
</style>
