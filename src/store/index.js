// store/index.js
import { createStore } from "vuex";

export default createStore({
  state: {
    locations: [],
  },
  mutations: {
    ADD_LOCATION(state, location) {
      state.locations.push(location);
    },
    SET_LOCATIONS(state, locations) {
      state.locations = locations; // replace entire array
    },
    CLEAR_LOCATIONS(state) {
      state.locations = [];
    },
  },
  actions: {
    async fetchLocations({ commit }) {
      try {
        const res = await fetch("http://localhost:3000/locations");
        const data = await res.json();
        commit("SET_LOCATIONS", data); // replace all locations at once
      } catch (err) {
        console.error("Failed to fetch locations:", err);
      }
    },
    async saveLocation({ commit }, location) {
      try {
        const res = await fetch("http://localhost:3000/locations", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(location),
        });
        const savedLocation = await res.json();
        commit("ADD_LOCATION", savedLocation); // add only the new location
      } catch (err) {
        console.error("Failed to save location:", err);
      }
    },
    async clearLocations({ commit }) {
      try {
        await fetch("http://localhost:3000/locations", {
          method: "DELETE",
        });
        commit("CLEAR_LOCATIONS"); // clear Vuex store
      } catch (err) {
        console.error("Failed to clear locations:", err);
      }
    },
  },
  getters: {
    allLocations: (state) => state.locations,
  },
});
