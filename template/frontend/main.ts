import { VueQueryPlugin } from "@tanstack/vue-query";
import { createApp } from "vue";
import App from "./App.vue";
import { queryClient } from "./queryClient";

createApp(App).use(VueQueryPlugin, { queryClient }).mount("#app");
