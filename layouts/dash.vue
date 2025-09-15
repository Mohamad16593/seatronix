<template>
  <v-app>
    <v-app-bar elevation="0" class="bg-background">
      <div class="d-flex justify-space-between align-center w-100">
        <div class="d-flex align-center justify-center">
          <v-img class="logo" src="/logo.svg" width="70" height="70" />
          <p class="text-primary font-weight-bold">Seatronix Admin Dashboard</p>
        </div>
        <ThemeButton />
        <v-btn
          prepend-icon="mdi-logout"
          color="primary"
          @click="handleLogout"
          class="ml-auto"
        >
          Logout
        </v-btn>
      </div>
    </v-app-bar>
    <client-only>
      <v-navigation-drawer expand-on-hover permanent rail class="bg-background">
        <v-list density="compact" nav>
          <v-list-item
            prepend-icon="mdi-home"
            title="Home"
            class="text-primary"
            to="/dashboard"
            router
          />
          <v-list-item
            prepend-icon="mdi-plus"
            title="Add Products"
            class="text-primary"
            to="/dashboard/addProduct"
            router
          />
          <v-list-item
            prepend-icon="mdi-pencil"
            title="Edit Product"
            to="/dashboard/editProduct"
            router
            class="text-primary"
          />
          <v-list-item
            prepend-icon="mdi-image-plus"
            title="Add Image"
            to="/dashboard/addImage"
            router
            class="text-primary"
          />
        </v-list>
      </v-navigation-drawer>
    </client-only>

    <v-main
      class="bg-background"
      style="min-height: calc(100vh - 64px); margin-top: 64px"
    >
      <slot />
    </v-main>
  </v-app>
</template>
<style scoped>
* {
  text-decoration: none;
}
</style>
<script setup>
const { logout } = useAuth();
const handleLogout = async () => {
  await logout();
  navigateTo("/login");
};
</script>
