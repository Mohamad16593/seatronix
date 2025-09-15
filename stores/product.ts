// stores/product.ts
import { defineStore } from "pinia";
import type { Chair } from "~/types/chair";

export const useChairsStore = defineStore("product", () => {
  const chairs = ref<Chair[]>([]);
  const searchChairResults = ref<Chair[]>([]);
  const chairsByCategory = ref<Record<string, Chair[]>>({});
  const isLoading = ref(false);
  const isSearching = ref(false);
  const error = ref<Error | null>(null);

  async function fetchChairs() {
    isLoading.value = true;
    error.value = null;
    try {
      const data = await $fetch<Chair[]>("/api/chairs");
      chairs.value = data ?? [];
    } catch (err) {
      error.value = err instanceof Error ? err : new Error(JSON.stringify(err));
    } finally {
      isLoading.value = false;
    }
  }

  async function fetchChairsByCategory(category: string) {
    try {
      const data = await $fetch<Chair[]>(
        `/api/chairs/category?category=${category}`
      );
      // console.log("API response for category:", category, data);
      chairsByCategory.value[category] = data ?? [];
    } catch (err) {
      console.error("Failed to fetch category chairs:", err);
      chairsByCategory.value[category] = [];
    }
  }

  async function searchChairs(query: string) {
    isSearching.value = true;
    error.value = null;
    try {
      const data = await $fetch<Chair[]>(
        `/api/chairs/search?title=${encodeURIComponent(query)}`
      );
      searchChairResults.value = [...(data ?? [])];
    } catch (err) {
      error.value = err instanceof Error ? err : new Error(JSON.stringify(err));
      console.error(err);
    } finally {
      isSearching.value = false;
    }
  }

  async function deleteChair(id: string) {
    try {
      await $fetch(`/api/chairs/${id}`, { method: "DELETE" });
      chairs.value = chairs.value.filter((chair) => chair._id !== id);
      searchChairResults.value = searchChairResults.value.filter(
        (chair) => chair._id !== id
      );
    } catch (err) {
      console.error("Failed to delete chair:", err);
    }
  }

  return {
    chairs,
    chairsByCategory,
    isLoading,
    error,
    fetchChairs,
    fetchChairsByCategory,
    searchChairs,
    isSearching,
    searchChairResults,
    deleteChair,
  };
});
