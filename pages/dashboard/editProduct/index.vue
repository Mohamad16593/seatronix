<template>
  <v-container>
    <v-row>
      <v-col cols="12">
        <div class="content ma-3 bg-background">
          <h2 class="mb-10 text-wrap text-primary">Edit Product</h2>
          <v-text-field
            v-model="query"
            label="Search for chair to edit..."
            variant="outlined"
            color="primary"
            base-color="primary"
            class="w-75"
            append-inner-icon="mdi-magnify"
            @keyup.enter="onSearch"
            @click:append-inner="onSearch"
          ></v-text-field>

          <!-- Results Table -->
          <v-data-table
            :headers="headers"
            :items="results"
            :loading="searching"
            color="primary"
            class="mt-4 bg-background mx-5"
            no-data-text="No results found"
          >
            <template #item.actions="{ item }">
              <v-btn
                color="green"
                size="small"
                variant="flat"
                class="mr-2"
                @click="onEdit(item._id)"
              >
                Edit
              </v-btn>
              <v-btn
                color="red"
                size="small"
                variant="flat"
                @click="onDelete(item._id)"
              >
                Delete
              </v-btn>
            </template>
          </v-data-table>
          <v-dialog v-model="deleteDialog" max-width="400">
            <v-card class="pa-4">
              <v-card-title class="text-h6">Confirm Deletion</v-card-title>
              <v-card-text>
                Are you sure you want to delete this chair?
              </v-card-text>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn variant="text" @click="deleteDialog = false"
                  >Cancel</v-btn
                >
                <v-btn color="red" variant="flat" @click="confirmDelete">
                  Delete
                </v-btn>
              </v-card-actions>
            </v-card>
          </v-dialog>
          <!-- Snackbar for Messages -->
          <v-snackbar v-model="snackbar" :color="snackbarColor" timeout="3000">
            {{ snackbarMessage }}
          </v-snackbar>
        </div>
        <!-- Search Bar -->
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { useChairsStore } from "~/stores/product";
import { useRouter } from "vue-router";

definePageMeta({
  layout: "dash",
});

const query = ref("");
const store = useChairsStore();
const { searchChairResults: results, isSearching: searching } =
  storeToRefs(store);

const deleteDialog = ref(false);
const chairToDelete = ref(null);
const snackbar = ref(false);
const snackbarMessage = ref("");
const snackbarColor = ref("success");
const router = useRouter();

const headers = [
  { title: "Title", key: "title" },
  { title: "Dimensions", key: "dimensions" },
  { title: "Rating", key: "rating" },
  { title: "Price (USD)", key: "price_usd" },
  { title: "Category", key: "category" },
  { title: "Actions", key: "actions", sortable: false },
];

function onSearch() {
  if (query.value.trim()) {
    store.searchChairs(query.value);
  }
}

function onEdit(id) {
  router.push(`/dashboard/editProduct/${id}`);
}

function onDelete(id) {
  chairToDelete.value = id;
  deleteDialog.value = true;
}
async function confirmDelete() {
  try {
    if (chairToDelete.value) {
      await store.deleteChair(chairToDelete.value);
      snackbarMessage.value = "Chair deleted successfully!";
      snackbarColor.value = "success";
    }
  } catch (err) {
    console.error("Failed to delete chair:", err);
    snackbarMessage.value = "Failed to delete chair.";
    snackbarColor.value = "error";
  } finally {
    snackbar.value = true;
    deleteDialog.value = false;
    chairToDelete.value = null;
  }
}
</script>
<style>
.v-data-table-header__content {
  font-weight: bold !important;
}
</style>
