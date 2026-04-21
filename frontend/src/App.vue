<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import FolderNode from '../../frontend/src/components/FolderNode.vue';

const rawFolders = ref([]);
const rightPanelItems = ref([]);

// ALGORITMA: Mengubah list flat menjadi struktur pohon (Tree)
const structuredTree = computed(() => {
  const map = {};
  const tree = [];
  rawFolders.value.forEach(item => map[item.id] = { ...item, children: [] });
  rawFolders.value.forEach(item => {
    if (item.parent_id) map[item.parent_id]?.children.push(map[item.id]);
    else tree.push(map[item.id]);
  });
  return tree;
});

const handleFolderClick = async (id: number) => {
  const res = await fetch(`http://localhost:3000/api/v1/content/${id}`);
  rightPanelItems.value = await res.json();
};

onMounted(async () => {
  const res = await fetch('http://localhost:3000/api/v1/tree');
  rawFolders.value = await res.json();
});
</script>

<template>
  <div class="explorer-container">
    <aside class="left-panel">
      <h3>Folder Structure</h3>
      <FolderNode
        v-for="rootFolder in structuredTree"
        :key="rootFolder.id"
        :node="rootFolder"
        @folder-click="handleFolderClick"
      />
    </aside>

    <main class="right-panel">
      <h3>Contents</h3>
      <div class="item-list">
        <div v-for="item in rightPanelItems" :key="item.id" class="grid-item">
          <span class="icon">{{ item.type === 'folder' ? '📁' : '📄' }}</span>
          <p>{{ item.name }}</p>
        </div>
      </div>
    </main>
  </div>
</template>

<style>
.explorer-container { display: flex; height: 100vh; overflow: hidden; }
.left-panel { width: 300px; border-right: 2px solid #eee; padding: 20px; overflow-y: auto; }
.right-panel { flex: 1; padding: 20px; background: #e7e7e7; }
.item-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(100px, 1fr)); gap: 15px; }
.grid-item { text-align: center; padding: 10px; border: 1px solid #eee; border-radius: 8px; }
</style>
