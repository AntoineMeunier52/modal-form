import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  modules: ["../src/module"],
  myModule: {},
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  vite: {
    plugins: [tailwindcss()],
  },
});
