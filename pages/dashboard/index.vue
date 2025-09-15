<script setup>
definePageMeta({
  layout: "dash",
  middleware: "auth",
});
const cards = [
  {
    title: "Add new chair product to the data base",
    icon: "mdi-plus",
  },
  {
    title: "Edit or delete an existing chair product information",
    icon: "mdi-pencil",
  },
  {
    title:
      "Add new product image to your cloudinary account to use its link as product image",
    icon: "mdi-image-plus",
  },
];
</script>
<template>
  <div class="main w-100">
    <h2 class="text-primary text-center my-16">
      Welcome to Sytronix dashboard .. you can here:
    </h2>
    <v-container>
      <v-row>
        <v-col cols="12" sm="6" md="4" v-for="card in cards" :key="card.icon">
          <v-card
            style="border: 1px solid #ffb300; border-radius: 20px"
            class="d-flex flex-column align-center pa-7 bg-background"
            height="250px"
            elevation="0"
          >
            <v-icon size="36" color="primary">{{ card.icon }}</v-icon>
            <v-card-title class="text-wrap text-center text-primary my-5">{{
              card.title
            }}</v-card-title>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
