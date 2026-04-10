import { createApp } from "vue";
import App from "./App.vue";
import store from "./store";
import VueGoogleMaps from "@fawmi/vue-google-maps";

const app = createApp(App);
const mapsApiKey = process.env.VUE_APP_GOOGLE_MAPS_API_KEY;

app.use(store);

app.use(VueGoogleMaps, {
  load: {
    key: mapsApiKey,
  },
});

app.mount("#app");
