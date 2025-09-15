<script setup>
definePageMeta({
  layout: "dash",
  middleware: "auth"
});

const CLOUD_NAME = "dz52zjbjc";
const UPLOAD_PRESET = "myCloud";

//Cloudinary image uploading
const image = ref(null);
const imageUrl = ref("");
const loading = ref(false);

const uploadImage = async () => {
  if (!image.value) return;

  const file = image.value;
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  loading.value = true;
  try {
    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
      {
        method: "POST",
        body: formData,
      }
    );

    const data = await res.json();
    imageUrl.value = data.secure_url;
  } catch (error) {
    console.error("Upload failed", error);
  } finally {
    loading.value = false;
  }
};

const copyToClipboard = () => {
  navigator.clipboard.writeText(imageUrl.value);
};
</script>
<template>
  <div class="add-product">
    <v-container>
      <v-row>
        <v-col cols="12" align="center">
          <v-card class="pa-6 bg-background" elevation="0">
            <v-card-title class="mb-10 text-wrap text-primary">Upload Image to Cloudinary</v-card-title>
            <v-card-text>
              <v-file-input
                v-model="image"
                color="secondary"
                variant="outlined" base-color="primary"
                accept="image/*"
                label="Choose an image"
                @change="uploadImage"
              ></v-file-input>

              <v-progress-linear
                v-if="loading"
                indeterminate
                color="secondary"
                class="my-3"
              ></v-progress-linear>

              <div v-if="imageUrl">
                <p>Uploaded Image URL:</p>
                <v-text-field
                  v-model="imageUrl"
                  color="secondary"
                  readonly
                  variant="outlined"
                  append-icon="mdi-content-copy"
                  @click:append="copyToClipboard"
                ></v-text-field>

                <img :src="imageUrl"  class="my-7 "></img>
              </div>
            </v-card-text>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>
