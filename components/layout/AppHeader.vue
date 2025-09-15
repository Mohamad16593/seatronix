<template>
  <div>
    <v-app-bar
      app
      calss=" text-text"
      class="my-2"
      style="backdrop-filter: blur(30px); background-color: transparent"
      elevation="0"
    >
      <div
        class="d-flex mx-3 mx-sm-10 flex-row w-100 align-center justify-space-between"
      >
        <div class="d-flex align-center justify-center">
          <v-img class="logo" src="/logo.svg" width="70" height="70" />
          <p class="company-title text-primary">Seatronix</p>
        </div>

        <div class="actions d-flex">
          <ThemeButton />
          <v-btn icon @click="showSearch = !showSearch">
            <v-icon color="primary">mdi-magnify</v-icon>
          </v-btn>
        </div>
      </div>
    </v-app-bar>
    <v-dialog v-model="showSearch" max-width="600">
      <v-card class="pa-10 bg-background">
        <v-card-title>
          <v-text-field
            v-model="query"
            variant="outlined"
            class="bg-background text-primary"
            label="Type a chair name for seach..."
            prepend-inner-icon="mdi-magnify"
            hide-details
            dense
            autofocus
            @input="handleSearch"
          />
        </v-card-title>

        <v-card-text>
          <v-list
            v-if="searchChairResults.length"
            class="search-results bg-background"
          >
            <v-list-item
              class="text-primary"
              v-for="chair in searchChairResults"
              :key="chair._id"
              @click="goToChair(chair._id)"
            >
              <v-list-item-title>{{ chair.title }}</v-list-item-title>
              <v-list-item-subtitle>{{ chair.category }}</v-list-item-subtitle>
            </v-list-item>
          </v-list>

          <div v-else class="text-center text-primary">
            <p>No results found.</p>
          </div>
        </v-card-text>

        <v-card-actions>
          <v-spacer />
          <v-btn text color="primary" @click="showSearch = false">Close</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>
<script setup>
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { useChairsStore } from "~/stores/product";

const router = useRouter();
const showSearch = ref(false);
const query = ref("");

// ✅ Use the store
const chairStore = useChairsStore();
const { searchChairResults } = storeToRefs(chairStore);
const { searchChairs } = chairStore;

// Trigger search
const handleSearch = async () => {
  if (!query.value.trim()) {
    searchChairResults.value = [];
    return;
  }
  await searchChairs(query.value);
};

// Go to chair page on click
const goToChair = (id) => {
  showSearch.value = false;
  query.value = "";
  searchChairResults.value = [];
  router.push(`/${id}`);
};
</script>
<style scoped>
.company-title {
  font-weight: bold;
  font-size: 25px;
}
.logo {
  transform: translate(15px, 1px);
}
</style>
