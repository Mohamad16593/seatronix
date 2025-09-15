import "@mdi/font/css/materialdesignicons.css";

import "vuetify/styles";
import { createVuetify } from "vuetify";

export default defineNuxtPlugin((app) => {
  const vuetify = createVuetify({
    // Themes
    theme: {
      defaultTheme: "light",
      themes: {
        light: {
          dark: false,
          colors: {
            primary: "#1976d2",
            secondary: "#ffb300",
            background: "#eee3e3ff",
            text: "#252424ff",
            accent: "#00acc1",
          },
        },
        dark: {
          dark: true,
          colors: {
            primary: "#0788f1ff",
            secondary: "#fac000ff",
            background: "#252424ff",
            text: "#eee3e3ff",
            accent: "#4dd0e1",
          },
        },
      },
    },
  });
  app.vueApp.use(vuetify);
});
