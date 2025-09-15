<template>
  <v-container>
    <v-row>
      <v-col cols="12" md="8">
        <v-card class="ma-3 bg-background" elevation="0">
          <h2 class="mb-10 text-wrap text-primary">
            This is the original information, edit desired fields and keep
            others filled without changing
          </h2>
          <v-card-text>
            <v-form ref="formRef">
              <!-- Title -->
              <v-text-field
                v-model="form.title"
                label="Title"
                variant="outlined"
                color="primary"
                base-color="primary"
                class="mb-5"
                :error-messages="errors.title"
              />

              <!-- Description -->
              <v-textarea
                v-model="form.description"
                label="Description"
                variant="outlined"
                class="mb-5"
                color="primary"
                base-color="primary"
                :error-messages="errors.description"
              />

              <!-- Dimensions -->
              <v-text-field
                v-model="form.dimensions"
                variant="outlined"
                class="mb-5"
                color="primary"
                base-color="primary"
                label="Dimensions (e.g. 50x50x78 cm)"
                :error-messages="errors.dimensions"
              />

              <!-- Price -->
              <v-text-field
                v-model.number="form.price_usd"
                label="Price (USD)"
                class="mb-5"
                variant="outlined"
                color="primary"
                base-color="primary"
                type="number"
                :error-messages="errors.price_usd"
              />

              <!-- Weight -->
              <v-text-field
                v-model.number="form.weight_kg"
                label="Weight (kg)"
                variant="outlined"
                color="primary"
                base-color="primary"
                class="mb-5"
                type="number"
                :error-messages="errors.weight_kg"
              />

              <!-- Rating -->
              <v-text-field
                v-model.number="form.rating"
                label="Rating (0–5)"
                type="number"
                step="0.1"
                variant="outlined"
                class="mb-5"
                color="primary"
                base-color="primary"
                :error-messages="errors.rating"
              />

              <!-- Image URL -->
              <v-text-field
                v-model="form.image_url"
                label="Image URL"
                class="mb-5"
                variant="outlined"
                color="primary"
                base-color="primary"
                :error-messages="errors.image_url"
              />

              <!-- Category -->
              <v-text-field
                v-model="form.category"
                label="Category"
                class="mb-5"
                variant="outlined"
                color="primary"
                base-color="primary"
                :error-messages="errors.category"
              />
            </v-form>
          </v-card-text>

          <v-card-actions>
            <v-spacer />
            <v-btn variant="outlined" color="primary" @click="onCancel"
              >Cancel</v-btn
            >
            <v-btn
              variant="outlined"
              color="primary"
              :loading="saving"
              @click="onSave"
            >
              Save
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Snackbar -->
    <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
      {{ snackbarMessage }}
    </v-snackbar>
  </v-container>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { chairEditSchema } from "~/utilis/chairSchema";
import { useChairsStore } from "~/stores/product";

definePageMeta({
  layout: "dash",
});

const route = useRoute();
const router = useRouter();
const store = useChairsStore();

const form = reactive({
  title: "",
  description: "",
  dimensions: "",
  price_usd: null,
  weight_kg: null,
  rating: null,
  image_url: "",
  category: "",
});

const errors = reactive({});
const saving = ref(false);

// Snackbar state
const snackbar = ref(false);
const snackbarMessage = ref("");
const snackbarColor = ref("success");

// Fetch chair data by ID
onMounted(async () => {
  try {
    const id = route.params.id;
    const data = await $fetch(`/api/chairs/${id}`);
    Object.assign(form, data); // prefill
  } catch (err) {
    snackbarMessage.value = "Failed to load chair";
    snackbarColor.value = "error";
    snackbar.value = true;
  }
});

// Validate & save
async function onSave() {
  // reset errors
  errors.title =
    errors.description =
    errors.dimensions =
    errors.price_usd =
    errors.weight_kg =
    errors.rating =
    errors.image_url =
    errors.category =
      null;

  const result = chairEditSchema.safeParse(form);
  if (!result.success) {
    // map Zod errors to Vuetify error-messages
    result.error.issues.forEach((e) => {
      errors[e.path[0]] = e.message;
    });

    snackbarMessage.value = "Please fix the highlighted errors.";
    snackbarColor.value = "error";
    snackbar.value = true;

    return;
  }

  saving.value = true;
  try {
    const id = route.params.id;
    await $fetch(`/api/chairs/${id}`, {
      method: "PUT",
      body: result.data,
    });

    snackbarMessage.value = "Chair updated successfully";
    snackbarColor.value = "success";
    snackbar.value = true;
  } catch (err) {
    console.error(err);
    snackbarMessage.value = "Failed to update chair";
    snackbarColor.value = "error";
    snackbar.value = true;
  } finally {
    saving.value = false;
  }
}

function onCancel() {
  router.back();
}
</script>
