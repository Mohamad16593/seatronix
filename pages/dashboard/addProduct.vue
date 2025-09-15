<script setup>
import { useForm, useField } from "vee-validate";
import { toTypedSchema } from "@vee-validate/zod";
import { chairSchema } from "~/utilis/chairSchema";

definePageMeta({
  layout: "dash",
  middleware: "auth",
});

const router = useRouter();
//Define typed schema
const formSchema = toTypedSchema(chairSchema);
const snackbar = ref(false);
const snackbarMessage = ref("");
const snackbarColor = ref("success");

// Use vee-validate with zod schema
const { handleSubmit, errors, resetForm } = useForm({
  validationSchema: formSchema,
});

// Define each form field with useField
const { value: title } = useField("title");
const { value: description } = useField("description");
const { value: dimensions } = useField("dimensions");
const { value: price_usd } = useField("price_usd");
const { value: weight_kg } = useField("weight_kg");
const { value: rating } = useField("rating");
const { value: image_url } = useField("image_url");
const { value: category } = useField("category");

// Handle form submission
const onSubmit = handleSubmit(async (values) => {
  try {
    const response = await $fetch("/api/chairs", {
      method: "POST",
      body: values,
    });

    snackbarMessage.value = "chair added successfully";
    snackbarColor.value = "success";
    resetForm();
  } catch (error) {
    snackbarMessage.value = "Failed to add chair.";
    snackbarColor.value = "error";
  }
  snackbar.value = true;
});
</script>
<template>
  <div class="add-product">
    <v-container>
      <v-row>
        <v-col cols="12">
          <v-card class="ma-3 bg-background w-75" elevation="0">
            <h2 class="mb-10 text-wrap text-primary">Add New Product</h2>

            <v-form @submit.prevent="onSubmit">
              <v-text-field
                v-model="title"
                variant="outlined"
                label="Title"
                color="primary"
                base-color="primary"
                :error-messages="errors.title"
                class="mb-5"
              />
              <v-textarea
                v-model="description"
                variant="outlined"
                class="mb-5"
                label="Description"
                color="primary"
                base-color="primary"
                :error-messages="errors.description"
              />
              <v-text-field
                v-model="dimensions"
                variant="outlined"
                class="mb-5"
                label="Dimensions"
                color="primary"
                base-color="primary"
                :error-messages="errors.dimensions"
              />
              <v-text-field
                v-model.number="price_usd"
                variant="outlined"
                class="mb-5"
                label="Price (USD)"
                type="number"
                color="primary"
                base-color="primary"
                :error-messages="errors.price_usd"
              />
              <v-text-field
                v-model.number="weight_kg"
                label="Weight (kg)"
                variant="outlined"
                type="number"
                class="mb-5"
                color="primary"
                base-color="primary"
                :error-messages="errors.weight_kg"
              />
              <v-text-field
                v-model.number="rating"
                label="Rating"
                class="mb-5"
                type="number"
                color="primary"
                base-color="primary"
                variant="outlined"
                :error-messages="errors.rating"
              />
              <v-text-field
                v-model="image_url"
                label="Image URL"
                color="primary"
                base-color="primary"
                class="mb-5"
                variant="outlined"
                :error-messages="errors.image_url"
              />
              <v-text-field
                v-model="category"
                class="mb-5"
                label="Category"
                color="primary"
                base-color="primary"
                variant="outlined"
                :error-messages="errors.category"
              />

              <div class="actions d-flex justify-end">
                <v-btn
                  type="submit"
                  variant="outlined"
                  color="primary"
                  class="mt-4 mr-2"
                  to="/dashboard"
                >
                  Back
                </v-btn>
                <v-btn
                  type="submit"
                  variant="outlined"
                  color="primary"
                  class="mt-4"
                >
                  <v-icon color="primary" start>mdi-plus</v-icon>
                  Add Product
                </v-btn>
              </div>
            </v-form>
          </v-card>
          <!-- Snackbar for Messages -->
          <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
            {{ snackbarMessage }}
          </v-snackbar>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
