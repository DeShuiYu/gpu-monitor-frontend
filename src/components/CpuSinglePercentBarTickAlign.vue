<script setup lang="ts">

import {nextTick, onMounted, onUnmounted, ref, watch} from "vue";
import {useElementSize} from "@vueuse/core";
import * as echarts from 'echarts';

interface CpuCore {
  cpu_usage: number,
  name: string,
  brand: string,
  frequency: string,
  vendor_id: string,
}
const props = defineProps<{
  cpucores: [CpuCore]
}>()

const chartRef = ref<HTMLElement | null>(null);
let chart:echarts.ECharts | null = null;


const {width, height} = useElementSize(chartRef)

const initChart = () => {
  if(!chartRef.value)return;
  chart = echarts.init(chartRef.value, null, { renderer: 'canvas' });

  const option:echarts.EChartsOption = {
    title: { text: 'CPU Core Usage', left: 'center' },
    tooltip: {
      trigger: 'axis',
      confine: true,
      formatter: (params:any)=>{
        const p = params[0];
        const core = props.cpucores[p.dataIndex];
        return `<strong>Name:</strong>${p.name}<br><strong>Brand:</strong>${core?.brand}<br><strong>Frequency:</strong>${core?.frequency}<br><strong>VendorId:</strong>${core?.vendor_id}<br><strong>CpuCore(%):</strong>${p.value}`;
      },
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
    },
    xAxis: [
      {
        type: 'category',
        data: props.cpucores.map(item => item.name),
        axisTick: {
          alignWithLabel: true
        }
      }
    ],
    yAxis: [
      {
        type: 'value',
        splitLine: { lineStyle: { color: '#eee', type: 'dashed' } },
        axisLabel: { formatter: (value:number)=> value.toFixed(2) +'%', color: '#999' }
      }
    ],
    series: [
      {
        name: 'CPU Core(%)',
        type: 'bar',
        barWidth: '60%',
        data: props.cpucores.map(item => item.cpu_usage)
      }
    ]
  }

  chart.setOption(option);
};

const updateData = () => {

  if (chart){
    chart.setOption( {
      xAxis: { data: props.cpucores.map(item => item.name) },
      series: [{ data: props.cpucores.map(item => item.cpu_usage) }]
    })
  }
}

watch([props.cpucores], () => {
  updateData();
}, { immediate: true })

watch([width, height], () => {
  chart?.resize();
})

onMounted(()=>{
  nextTick(()=>{
    initChart();
    updateData();
  })
})

onUnmounted(()=>{
  if(chart){
    chart.dispose();
    chart = null;
  }
})

</script>

<template>
  <div ref="chartRef" class="w-full h-96 min-h-64 "></div>
</template>

<style scoped>
:global(.dark) .echarts-for-vue {
  /* echarts 会在暗色背景下自动调整，你也可以强制指定 */
}
</style>