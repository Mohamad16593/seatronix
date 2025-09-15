<script setup>
//for theme
import { useTheme } from "vuetify";
const theme = useTheme();
const isDark = computed(() => theme.global.name.value === "dark");

const toggleTheme = () => {
  theme.global.name.value = isDark.value ? "light" : "dark";
};
</script>
<template>
  <div class="theme">
    <v-btn icon @click="toggleTheme">
      <v-icon color="primary">{{
        isDark ? "mdi-weather-sunny" : "mdi-weather-night"
      }}</v-icon>
    </v-btn>
  </div>
</template>
