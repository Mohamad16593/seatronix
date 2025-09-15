<script setup lang="ts">
import { useAuth } from "~/composables/useAuth";
definePageMeta({
  layout: false,
});

const { login, user } = useAuth();
const username = ref("");
const password = ref("");
const errorMessage = ref("");
const loading = ref(false);
const onSubmit = async () => {
  errorMessage.value = "";
  loading.value = true;
  try {
    await login(username.value, password.value);

    if (user.value) {
      //  redirect to dashboard
      navigateTo("/dashboard");
    } else {
      //  invalid credentials

      errorMessage.value = "Invalid username or password";
    }
  } catch (err) {
    console.error(err);
    errorMessage.value = "Something went wrong. Please try again.";
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <v-container class="d-flex justify-center align-center" style="height: 100vh">
    <v-card class="pa-6 w-50 bg-transparent" elevation="4">
      <v-card-title class="text-h6 mb-4">Admin Login</v-card-title>

      <v-form @submit.prevent="onSubmit">
        <v-text-field
          v-model="username"
          label="Username"
          variant="outlined"
          prepend-icon="mdi-account"
          color="primary"
          base-color="primary"
          required
        />

        <v-text-field
          v-model="password"
          label="Password"
          type="password"
          variant="outlined"
          prepend-icon="mdi-lock"
          color="primary"
          base-color="primary"
          required
        />
        <div class="actions d-flex justify-end">
          <v-btn
            :loading="loading"
            type="submit"
            color="primary"
            class="mt-4"
            variant="outlined"
          >
            Login
          </v-btn>
        </div>

        <v-alert v-if="errorMessage" type="error" variant="tonal" class="mt-4">
          {{ errorMessage }}
        </v-alert>
      </v-form>
    </v-card>
  </v-container>
</template>
<style></style>
