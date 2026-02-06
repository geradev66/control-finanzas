<script>
import Chart from "chart.js/auto";
import { onMounted, onUnmounted, ref } from "vue";

export default {
  name: "ChartComponent",
  props: {
    type: { type: String, required: true }, // "bar", "doughnut", etc.
    data: { type: Object, required: true },
    options: { type: Object, default: () => ({ responsive: true }) },
  },
  setup(props) {
    const canvas = ref(null);
    let chartInstance = null;

    onMounted(() => {
      chartInstance = new Chart(canvas.value, {
        type: props.type,
        data: props.data,
        options: props.options,
      });
    });

    onUnmounted(() => {
      if (chartInstance) {
        chartInstance.destroy();
      }
    });

    return { canvas };
  },
};
</script>

<template>
  <canvas ref="canvas"></canvas>
</template>
