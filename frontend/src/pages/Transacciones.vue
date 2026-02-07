<script lang="ts" setup>
import Button from "primevue/button";
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import InputText from 'primevue/inputtext';
import HistorialIngreso from '../components/HistorialIngreso.vue';
import HistorialEgreso from '../components/HistorialEgreso.vue';

</script>


<template>
  <div class="flex justify-between mx-auto py-6 px-15">
        <h2 class="text-2xl font-bold text-center text-gray-800">Transacciones</h2>
        <router-link to="/">
          <Button label="Regresar" />
        </router-link>

    </div>

  

    <div class="card mx-auto w-3xl">
        <Tabs value="0">
            <TabList>
                <Tab value="0">Ingresos</Tab>
                <Tab value="1">Egresos</Tab>

            </TabList>
            <TabPanels>
              
                <TabPanel value="0" class="flex flex-col items-center justify-center">
                  <h2 class="text-2xl font-bold text-center text-gray-800">Registrar ingresos</h2>
                  <form class="flex flex-col">
                    <label for="title" class="text-lg font-bold text-gray-800">Titulo</label>
                    <InputText type="text" v-model="value" placeholder="Ingresa el titulo del ingreso" class="w-2xl mb-4"/>
                    <label for="amount" class="text-lg font-bold text-gray-800">Monto</label>
                    <InputText type="number" v-model="value" placeholder="Ingresa el  monto del ingreso" class="w-2xl mb-4"/>
                    <Button label="Agregar" type="submit" class="w-2xl"/>
                  </form>
                  <!-- Historial de ingresos -->
                  <h2 class="font-bold text-center text-gray-800 mt-5">Historial de ingresos (1)</h2>
                  <HistorialIngreso />
                </TabPanel>
                
                <TabPanel value="1" class="flex flex-col items-center justify-center">
                  <h2 class="text-2xl font-bold text-center text-gray-800">Registrar egresos</h2>
                  <form class="flex flex-col">
                    <label for="title" class="text-lg font-bold text-gray-800">Titulo</label>
                    <InputText type="text" v-model="value" placeholder="Ingresa el titulo del ingreso" class="w-2xl mb-4"/>
                    <label for="amount" class="text-lg font-bold text-gray-800">Monto</label>
                    <InputText type="number" v-model="value" placeholder="Ingresa el  monto del ingreso" class="w-2xl mb-4"/>
                    <Button label="Agregar" severity="danger" type="submit" class="w-2xl"/>
                  </form>
                  <!-- Historial de egresos -->
                   <h2 class="font-bold text-center text-gray-800 mt-5">Historial de egresos (1)</h2>
                  <HistorialEgreso />
                </TabPanel>
            </TabPanels>
        </Tabs>
    </div>

    
</template>