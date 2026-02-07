
<script setup>
import Card from 'primevue/card';
import Button from 'primevue/button';

</script>
<template>
    <Card class="w-full mt-4">
    <template #content>
        <span class="flex justify-between items-center">
            <div>
                <p>
                    Compra de ropa
                </p>
                <p>
                    04/02/2026
                </p>
            </div>
            <div class="flex items-center justify-between gap-4">
                <p class="text-green-600 font-bold">
                    $500
                </p>
                <span class="text-sm text-gray-500 flex items-center justify-between gap-2">
                    <Button type="button" icon="pi pi-pencil" class="w-12 h-8"/>
                    <Button  type="button" severity="danger" icon="pi pi-trash" class="w-12 h-8"/>
                </span>
            </div>
       </span>

    </template>
</Card>
</template>

<style lang="scss" scoped>

</style>