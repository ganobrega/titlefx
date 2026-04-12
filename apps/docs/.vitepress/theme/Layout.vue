<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import HomeHeroLogo from "./components/HomeHeroLogo.vue";
</script>

<template>
  <DefaultTheme.Layout>
    <template #home-hero-image>
      <HomeHeroLogo class="image-src" />
    </template>
  </DefaultTheme.Layout>
</template>
