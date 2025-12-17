<script setup lang="ts">
import * as echarts from 'echarts';
import { onMounted, onUnmounted, ref, watch, nextTick } from 'vue';
import { useElementSize } from '@vueuse/core';

const props = defineProps<{
  timeLabels:string[],
  gpuUtils:any[]
}>()

const chartRef = ref<HTMLElement |null>(null);
let chart:echarts.ECharts | null = null;


const {width, height} = useElementSize(chartRef)
const initChart =  () => {
  if(!chartRef.value)return;
  chart = echarts.init(chartRef.value, null, { renderer: 'canvas' });
  const option:echarts.EChartsOption = {
    title: {
      text: 'GPU Util'
    },
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: props.gpuUtils.map(gpuUtil=>gpuUtil.busid)
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '20%',
      containLabel: true
    },
    toolbox: {
      feature: {
        saveAsImage: {}
      }
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: props.timeLabels
    },
    yAxis: {
      type: 'value',
      axisLabel: { formatter: (value:number)=> value.toFixed(0) +'%', color: '#999' }
    },
    series:props.gpuUtils.map((item)=>{
      return {
        name:item.busid,
        type:'line',
        data:item.util,
      }
    })

  };
  chart.setOption(option);
}

const updateChart = () => {
  if(!chart)return;
  chart.setOption({
    xAxis: {
      data: props.timeLabels  // 同时更新 x 轴数据
    },
    yAxis: {
      type: 'value'
    },
    series:props.gpuUtils.map((item,index)=>{
      return {
        name:item.busid,
        type:'line',
        data:item.util,
        z:index,
      }
    })
  });
};

watch(() => [props.timeLabels,props.gpuUtils], ()=>{
  nextTick(()=>{
    updateChart();
  })
}, { immediate: true })
watch([width, height], ()=>{
  chart?.resize();
})
onMounted(()=>{
  nextTick().then(()=>{
    initChart();
    updateChart();
  })
});

onUnmounted(()=>{
  chart?.dispose();
})

</script>

<template>
  <div ref="chartRef" class="w-full h-96 min-h-64"></div>
</template>

<style scoped>

</style>