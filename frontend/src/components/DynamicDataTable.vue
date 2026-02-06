<script setup>
import { defineProps, ref, computed } from "vue"
import DataTable from "primevue/datatable"
import Column from "primevue/column"
import Button from "primevue/button"
import InputText from "primevue/inputtext"
import IconField from "primevue/iconfield"
import InputIcon from "primevue/inputicon"
import { FilterMatchMode } from "@primevue/core/api"

const props = defineProps({
  data: { type: Array, required: true },
  columns: { type: Array, required: true },
  onDelete: { type: Function, required: true } // función que recibe el id o fila
})

const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
})

const globalFilterFields = computed(() => props.columns.map(col => col.field))
</script>

<template>
  <div class="bg-white p-6 rounded-lg shadow-md">
    <div class="mb-4 flex justify-end">
      <IconField iconPosition="left">
          <InputIcon class="pi pi-search" />
          <InputText v-model="filters['global'].value" placeholder="Buscar..." />
      </IconField>
    </div>

    <DataTable
      :value="data"
      responsiveLayout="scroll"
      class="p-datatable-striped"
      paginator
      :rows="5"
      :rowsPerPageOptions="[5, 10, 20]"
      v-model:filters="filters"
      :globalFilterFields="globalFilterFields"
    >
      <!-- Render dinámico de columnas -->
      <Column
        v-for="col in columns"
        :key="col.field"
        :field="col.field"
        :header="col.header"
        :sortable="col.sortable"
      />

      <!-- Columna de acciones -->
      <Column header="Acciones">
        <template #body="slotProps">
          <Button
            label="Eliminar"
            icon="pi pi-trash"
            class="!bg-red-500 !border-red-500"
            size="small"
            @click="onDelete(slotProps.data)"
          />
        </template>
      </Column>
    </DataTable>
  </div>
</template>


