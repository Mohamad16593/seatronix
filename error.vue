<template>
  <div class="err-page bg-background">
    <v-container>
      <v-row justify="center" align="center" style="min-height: 100vh">
        <v-col cols="12" class="text-center text-primary">
          <h1 class="text-secondary">{{ error.statusCode }}</h1>
          <h2>Oops! Something went wrong</h2>
          <p>{{ error.message }}</p>

          <!-- Show button only for 404 -->
          <div v-if="error.statusCode === 404" class="mt-4">
            <v-btn color="primary" @click="goHome" variant="outlined">
              Go to Home
            </v-btn>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
definePageMeta({
  layout: false, // no default layout
});

// Nuxt injects the error object here
const props = defineProps({
  error: {
    type: Object,
    required: true,
  },
});

const router = useRouter();

function goHome() {
  router.push("/");
}
</script>
