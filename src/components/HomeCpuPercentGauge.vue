<script setup lang="ts">
import * as echarts from 'echarts';
import { onMounted, onUnmounted, ref, watch, nextTick } from 'vue';
import { useElementSize } from '@vueuse/core';

const props = defineProps<{
  dataPercent: number;
  title: string;
}>();

const chartRef = ref<HTMLElement | null>(null);
let chart: echarts.ECharts | null = null;

const {width, height} = useElementSize(chartRef)

const initChart = () => {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value, null, { renderer: 'canvas' });
  const option:echarts.EChartsOption = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        center: ['50%', '75%'],
        radius: '90%',
        min: 0,
        max: 100,
        splitNumber: 10,
        axisLine: {
          lineStyle: {
            width: 6,
            color: [
              [0.80, '#7CFFB2'],
                [0.90, '#FFBF00'],
              [1, '#FF6E76']
            ]
          }
        },
        pointer: {
          icon: 'path://M12.8,0.7l12,40.1H0.7L12.8,0.7z',
          length: '12%',
          width: 20,
          offsetCenter: [0, '-60%'],
          itemStyle: {
            color: 'auto'
          }
        },
        axisTick: {
          length: 12,
          lineStyle: {
            color: 'auto',
            width: 2
          }
        },
        splitLine: {
          length: 20,
          lineStyle: {
            color: 'auto',
            width: 5
          }
        },
        axisLabel: {
          color: '#464646',
          fontSize: 10,
          distance: -60,
          rotate: 'tangential',
          formatter: function (value: number) {
            return value + "%";
          }
        },
        title: {
          offsetCenter: [0, '-10%'],
          fontSize: 20
        },
        detail: {
          fontSize: 30,
          offsetCenter: [0, '-35%'],
          valueAnimation: true,
          formatter: function (value: number) {
            return value.toFixed(2) +"%";
          },
          color: 'inherit'
        },
        data: [
          {
            value: props.dataPercent,
            name: 'CPU(%)'
          }
        ]
      }
    ]
  };
  chart.setOption(option);
}

const updateData = () => {
  chart?.setOption({
    series: [
      {
        data: [
          {
            value: props.dataPercent,
            name: props.title
          }
        ]
      }
    ]
  });
}

watch(()=>props.dataPercent,()=>{
  updateData()
}, {immediate:true})

watch([width, height],()=>{
  chart?.resize();
})
onMounted(()=>{
  nextTick().then(()=>{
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
  <div ref="chartRef" class="w-full h-70 min-h-64"></div>
</template>

<style scoped>

</style>