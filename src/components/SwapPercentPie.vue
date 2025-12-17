<script setup lang="ts">
import * as echarts from 'echarts';
import {onMounted, onUnmounted, ref, watch, nextTick} from 'vue';
import {useElementSize} from '@vueuse/core';
import {formatBytes} from "../utils.ts";

interface Swap {
  free_swap: number,
  used_swap: number,
  total_swap: number,
  swap_percent: number,
}

const props = defineProps<{
  swap: Swap;
}>();

const chartRef = ref<HTMLElement | null>(null);
let chart: echarts.ECharts | null;

const {width, height} = useElementSize(chartRef);



const initChart = () => {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value, null, {renderer: 'canvas'});
  const option: echarts.EChartsOption = {
    title: {
      text: 'Swap Detail',
      subtext: `${props.swap.swap_percent.toFixed(2)}% | Total:${formatBytes(props.swap.total_swap)}`,
      left: 'center'
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        const data = params?.data;
        return `<strong>${params.name}:</strong>${formatBytes(data.value)} (${((data.value / props.swap.total_swap) * 100).toFixed(2)}%)`;
      }
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: `Total:${formatBytes(props.swap.total_swap)}`,
        type: 'pie',
        radius: '50%',
        color: props.swap.swap_percent >= 90?['#D3D3D3', '#FF4500']:props.swap.swap_percent >= 80?['#D3D3D3', '#FFFF00']:['#D3D3D3', '#008000'],
        data: [
          {value: props.swap.free_swap, name: 'Free'},
          {value: props.swap.used_swap, name: 'Used'},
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
          {value: props.swap.free_swap, name: 'Free'},
          {value: props.swap.used_swap, name: 'Used'},
        ]
      }]
    });
  }
};


watch(() => props.swap, () => {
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
  <div ref="chartRef" class="w-full h-96 min-h-64"></div>
</template>

<style scoped>

</style>