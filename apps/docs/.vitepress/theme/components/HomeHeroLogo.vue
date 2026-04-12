<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { withBase } from "vitepress";

const displaySrc = ref(withBase("/favicon.svg"));

const ICON_SELECTOR = 'link[rel~="icon"], link[rel="shortcut icon"]';

function syncFromDocument(): void {
  if (typeof document === "undefined") return;
  const link = document.querySelector(ICON_SELECTOR) as HTMLLinkElement | null;
  const href = link?.href?.trim();
  displaySrc.value = href && href.length > 0 ? href : withBase("/favicon.svg");
}

let headObserver: MutationObserver | null = null;

onMounted(() => {
  syncFromDocument();
  headObserver = new MutationObserver(syncFromDocument);
  headObserver.observe(document.head, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["href"],
  });
});

onUnmounted(() => {
  headObserver?.disconnect();
  headObserver = null;
});
</script>

<template>
  <img class="hero-favicon-mirror" :src="displaySrc" alt="titlefx" />
</template>

<style scoped>
/**
 * Match VPHero :deep(.image-src) max sizes so the mirror fills the hero slot
 * (plain <img> otherwise stays at intrinsic 32×32).
 */
.hero-favicon-mirror {
  box-sizing: border-box;
  width: 192px;
  height: 192px;
  /* object-fit: cover;
   */
}

@media (min-width: 640px) {
  .hero-favicon-mirror {
    width: 256px;
    height: 256px;
  }
}

@media (min-width: 960px) {
  .hero-favicon-mirror {
    width: 320px;
    height: 320px;
  }
}
</style>
