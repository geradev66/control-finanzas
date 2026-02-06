<script setup>
import Button from "primevue/button";
import Card from "primevue/card";
import ChartComponent from "../components/ChartComponent.vue";
import { reactive,ref } from "vue"
import DynamicDataTable from "../components/DynamicDataTable.vue"

// Datos para gráfico de barras
const barData = reactive({
  labels: ["Enero", "Febrero", "Marzo", "Abril"],
  datasets: [
    {
      label: "Ingresos",
      data: [20, 60, 30, 50],
      backgroundColor: "#00c950"
    },
    {
      label: "Egresos",
      data: [20, 10, 15, 25],
      backgroundColor: "#ec003f"
    }
  ]
})

// Datos para gráfico de dona
const doughnutData = reactive({
  labels: ["Gastos", "Ingresos"],
  datasets: [
    {
      data: [100, 200],
      backgroundColor: ["#ec003f", "#00c950"]
    }
  ]
})

// Opciones
const barOptions = { 
  responsive: true, 
  maintainAspectRatio: false 
}
const doughnutOptions = { 
  responsive: true, 
  maintainAspectRatio: false 
}


//columnas datatable 

const gastos = ref([
  { id: 1, description: "Compras", fecha: "2023-01-01", amount: 1000.00 },
  { id: 2, description: "Transporte", fecha: "2023-01-02", amount: 200.00 },
  { id: 3, description: "Alimentación", fecha: "2023-01-03", amount: 300.00 }
])

const gastoColumns = [
  { field: "id", header: "ID", sortable: true },
  { field: "description", header: "Descripción", sortable: true },
  { field: "fecha", header: "Fecha", sortable: true },
  { field: "amount", header: "Monto", sortable: true }
]

// Función para eliminar
const deleteGasto = (row) => {
  gastos.value = gastos.value.filter(g => g.id !== row.id)  
}
</script>

<template>
  <!-- Encabezado -->
  <section class="grid grid-cols-1 md:grid-cols-2 gap-4 px-10 py-5 items-center"> <!-- Encabezado -->
     <div class="md:col-span-1"> 
      <h2 class="text-gray-800 font-bold text-2xl">Control de Finanzas</h2> 
      <p class="text-gray-600">Dashboard de ingresos y egresos</p> </div> 
      <!-- Botón --> 
      <div class="md:col-span-1 flex md:justify-end"> <router-link to="/transacciones"> 
        <Button label="Gestionar transacciones" class="!text-white !bg-blue-500"/> 
      </router-link> </div> 
    </section>

  <!--cards-->
  <section class="grid grid-cols-1 md:grid-cols-3 gap-4 px-10 py-5">
    <Card class="!bg-blue-700 shadow-md">
        <template #title>
                  <p class="text-sm text-white">Balance total</p>
        </template>
        <template #content>
            <p class="m-0">
              <div class="flex justify-between">
                <h2 class="text-3xl font-bold text-white">1000.00</h2>
                <i class="pi pi-wallet !text-3xl text-white"></i>
              </div>
            </p>
        </template>
    </Card>

    <Card class="!bg-green-600 shadow-md">
        <template #title>
                  <p class="text-sm text-white">Total ingresos</p>
        </template>
        <template #content>
            <p class="m-0">
              <div class="flex justify-between">
                <h2 class="text-3xl font-bold text-white">1000.00</h2>
                <i class="pi pi-chart-line !text-3xl text-white"></i>
              </div>
            </p>
        </template>
    </Card>


    <Card class="!bg-red-500 shadow-md">
        <template #title>
                  <p class="text-sm text-white">Total egresos</p>
        </template>
        <template #content>
            <p class="m-0">
              <div class="flex justify-between">
                <h2 class="text-3xl font-bold text-white">1000.00</h2>
                <i class="pi pi-chevron-down !text-3xl text-white"></i>
              </div>
            </p>
        </template>
    </Card>
  </section>

      <!--grafica-->
    <section class="grid grid-cols-1 md:grid-cols-2 gap-4 px-10 py-5">
        
      <Card class="w-full shadow-md !bg-white">
        <template #title>
            <p class="text-lg font-bold text-center">Ventas Mensuales</p>
        </template>
        <template #content>
            <div class="h-80 w-full flex justify-center items-center">
                <ChartComponent ref="barChart" type="bar"
                :data="barData"
                :options="barOptions" />
            </div>
        </template>
    </Card>


    <Card class="w-full shadow-md !bg-white">
        <template #title>
            <p class="text-lg font-bold text-center">Distribución de Productos</p>
        </template>
        <template #content>
            <div class="h-80 w-full flex justify-center items-center">
                <ChartComponent ref="doughnutChart" type="doughnut"
                :data="doughnutData"
                :options="doughnutOptions" />
            </div>
          </template>
     </Card>
    </section>
    <section class="p-8">
      <!--datatable gastos-->
      <DynamicDataTable
        :data="gastos"
        :columns="gastoColumns"
        :onDelete="deleteGasto"
        class="!rounded"
      />
    </section>
</template>
