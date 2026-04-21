<script setup lang="ts">
// Definisi tipe data
interface Folder {
  id: number;
  name: string;
  children?: Folder[];
}

const props = defineProps<{
  node: Folder;
}>();

const emit = defineEmits(['folderClick']);
</script>

<template>
  <div class="folder-node">
    <div class="label" @click="emit('folderClick', node.id)">
      📁 {{ node.name }}
    </div>

    <div v-if="node.children && node.children.length" class="children-list">
      <FolderNode
        v-for="child in node.children"
        :key="child.id"
        :node="child"
        @folder-click="(id) => emit('folderClick', id)"
      />
    </div>
  </div>
</template>

<style scoped>
.folder-node { margin-left: 15px; }
.label { cursor: pointer; padding: 4px; border-radius: 4px; }
.label:hover { background: #e2e8f0; }
.children-list { border-left: 1px dashed #cbd5e1; }
</style>
