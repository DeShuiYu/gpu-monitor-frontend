<script setup lang="ts">
import * as echarts from 'echarts';
import {onMounted, onUnmounted, ref, watch, nextTick} from 'vue';
import {useElementSize} from '@vueuse/core';
import {formatBytes} from "../utils.ts";
import type {IMemory} from "../types/memory.ts";



const props = defineProps<{
  mem: IMemory;
}>();

const chartRef = ref<HTMLElement | null>(null);
let chart: echarts.ECharts | null;

const {width, height} = useElementSize(chartRef);


const initChart = () => {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value, null, {renderer: 'canvas'});
  const option: echarts.EChartsOption = {
    title: {
      text: 'Mem Detail',
      subtext: `${props.mem.mem_percent.toFixed(2)}% | Total:${formatBytes(props.mem.total_memory)} | Free:${formatBytes(props.mem.free_memory)}`,
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        const data = params?.data;
        return `<strong>${params.name}:</strong>${formatBytes(data.value)} (${((data.value / props.mem.total_memory) * 100).toFixed(2)}%)`;
      }
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: `Total:${formatBytes(props.mem.total_memory)}`,
        type: 'pie',
        radius: '50%',
        color: props.mem.mem_percent >= 90?['#D3D3D3', '#FF4500']:props.mem.mem_percent >= 80?['#D3D3D3', '#FFFF00']:['#D3D3D3', '#008000'],
        data: [
          {value: props.mem.available_memory, name: 'Available'},
          {value: props.mem.used_memory, name: 'Used'},
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  };
  chart.setOption(option);
};

const updateData = () => {
  if (chart) {
    chart.setOption({
      series: [{
        data: [
          {value: props.mem.available_memory, name: 'Available'},
          {value: props.mem.used_memory, name: 'Used'},
        ]
      }]
    });
  }
};

watch(() => props.mem, () => {
  updateData();
}, {immediate: true})


watch(
    [width, height],
    () => {
      chart?.resize();
    }
);

onMounted(() => {
  nextTick().then(() => {
    initChart();
    updateData();
  })
})

onUnmounted(() => {
  if (chart) {
    chart.dispose();
    chart = null;
  }
})

</script>

<template>
  <div ref="chartRef" class="w-full  min-h-[calc(50vh-6rem)]"></div>
</template>

<style scoped>

</style>