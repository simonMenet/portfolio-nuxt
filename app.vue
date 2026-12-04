<script setup lang="ts">
const menuOpen = ref(false)

const links = [
  { to: '/oeuvres', label: 'Œuvres' },
  { to: '/demarche', label: 'Démarche' },
  { to: '/contact', label: 'Contact' },
]

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <div class="flex min-h-[100svh] flex-col">
    <header class="sticky top-0 z-50 bg-[var(--plaster)] px-5 md:px-8">
      <div class="flex h-[var(--header)] items-center justify-between">
        <NuxtLink to="/" class="text-xl font-semibold tracking-tight md:text-2xl" @click="closeMenu">
          Simon MENET
        </NuxtLink>

        <nav class="site-nav hidden items-center gap-8 md:flex" aria-label="Navigation principale">
          <NuxtLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</NuxtLink>
        </nav>

        <button
          type="button"
          class="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="menuOpen = !menuOpen"
        >
          <span class="h-0.5 w-6 bg-[var(--ink)] transition-transform" :class="menuOpen ? 'translate-y-2 rotate-45' : ''" />
          <span class="h-0.5 w-6 bg-[var(--ink)] transition-opacity" :class="menuOpen ? 'opacity-0' : ''" />
          <span class="h-0.5 w-6 bg-[var(--ink)] transition-transform" :class="menuOpen ? '-translate-y-2 -rotate-45' : ''" />
        </button>
      </div>

      <nav
        v-if="menuOpen"
        id="mobile-menu"
        class="site-nav flex flex-col gap-2 pb-5 text-lg md:hidden"
        aria-label="Navigation mobile"
      >
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="py-2" @click="closeMenu">
          {{ link.label }}
        </NuxtLink>
      </nav>
    </header>

    <NuxtPage />

    <footer class="flex h-[var(--footer)] items-center px-5 text-sm text-[var(--ink-soft)] md:px-8">
      © Simon MENET, Coise
    </footer>
  </div>
</template>
