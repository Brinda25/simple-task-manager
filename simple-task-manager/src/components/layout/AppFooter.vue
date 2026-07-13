<script setup>
const year = new Date().getFullYear();
</script>

<template>
  <footer class="border-t bg-white">
    <div class="mx-auto flex max-w-7xl justify-between px-8 py-5 text-sm text-slate-500">
      <span> © {{ year }} Simple Task Manager </span>

      <span> Built with Vue 3 + Tailwind CSS </span>
    </div>
  </footer>
</template>
