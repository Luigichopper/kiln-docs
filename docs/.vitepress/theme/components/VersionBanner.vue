<script setup lang="ts">
import { computed } from 'vue';
import { useData, useRoute, withBase } from 'vitepress';
import { ARCHIVED_VERSIONS, CURRENT_VERSION } from '../../versions';

const route = useRoute();
const { site } = useData();

const normalizedPath = computed(() => {
  const base = site.value.base.replace(/\/$/, '');
  let p = route.path;
  if (base && p.startsWith(base)) {
    p = p.slice(base.length) || '/';
  }
  return p;
});

const archived = computed(() => {
  return ARCHIVED_VERSIONS.find((v) => {
    if (!v.prefix) return false;
    return normalizedPath.value === v.prefix || normalizedPath.value.startsWith(`${v.prefix}/`);
  });
});

const latestHref = computed(() => {
  if (!archived.value) return withBase('/');
  const stripped = normalizedPath.value.slice(archived.value.prefix.length) || '/';
  return withBase(stripped.startsWith('/') ? stripped : `/${stripped}`);
});
</script>

<template>
  <div v-if="archived" class="kiln-version-banner" role="note">
    <span>
      You are viewing archived documentation for Kiln
      <strong>{{ archived.label }}</strong> ({{ archived.mcRange }}).
    </span>
    <a class="kiln-version-link" :href="latestHref">
      Switch to {{ CURRENT_VERSION.label }} →
    </a>
  </div>
</template>

<style scoped>
.kiln-version-banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 16px;
  margin-bottom: 20px;
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid var(--vp-c-warning-2, #eab308);
  background: var(--vp-c-warning-soft, rgba(234, 179, 8, 0.12));
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.kiln-version-link {
  font-weight: 600;
  color: var(--vp-c-brand-1);
  text-decoration: none;
  white-space: nowrap;
}

.kiln-version-link:hover {
  text-decoration: underline;
}
</style>
