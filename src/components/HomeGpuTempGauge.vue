<script setup lang="ts">
import * as echarts from 'echarts';
import {onMounted, onUnmounted, ref, watch, nextTick} from 'vue';
import {useElementSize} from '@vueuse/core';

const props = defineProps<{
  gpuTemperature: number;
}>();
const chartRef = ref<HTMLElement | null>(null);
let chart: echarts.ECharts | null = null;
const {width, height} = useElementSize(chartRef)

const initChart = () => {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value, null, {renderer: 'canvas'});
  const option: echarts.EChartsOption = {
    series: [
      {
        type: 'gauge',
        center: ['50%', '60%'],
        startAngle: 200,
        endAngle: -20,
        min: 0,
        max: 100,
        splitNumber: 10,
        itemStyle: {
          color: props.gpuTemperature>=90? '#FF6E76': props.gpuTemperature>=80? "#FFBF00":"#7CFFB2"
        },
        progress: {
          show: true,
          width: 30
        },

        pointer: {
          show: false
        },
        axisLine: {
          lineStyle: {
            width: 30
          }
        },
        axisTick: {
          distance: -45,
          splitNumber: 5,
          lineStyle: {
            width: 2,
            color: '#999'
          }
        },
        splitLine: {
          distance: -50,
          length: 14,
          lineStyle: {
            width: 3,
            color: '#999'
          }
        },
        axisLabel: {
          distance: -3,
          color: '#999',
          fontSize: 13
        },
        anchor: {
          show: false
        },
        title: {
          show: false
        },
        detail: {
          valueAnimation: true,
          width: '20%',
          lineHeight: 30,
          borderRadius: 8,
          offsetCenter: ["0%", '-15%'],
          fontSize: 30,
          fontWeight: 'bolder',
          formatter: '{value}°C',
          color: 'inherit'
        },
        data: [
          {
            value: props.gpuTemperature
          }
        ]
      },

      {
        type: 'gauge',
        center: ['50%', '60%'],
        startAngle: 200,
        endAngle: -20,
        min: 0,
        max: 100,
        itemStyle: {
          color: props.gpuTemperature>=90? '#FF6E76': props.gpuTemperature>=80? "#FFBF00":"#7CFFB2"
        },
        progress: {
          show: true,
          width: 8
        },

        pointer: {
          show: false
        },
        axisLine: {
          show: false
        },
        axisTick: {
          show: false
        },
        splitLine: {
          show: false
        },
        axisLabel: {
          show: false
        },
        detail: {
          show: false
        },
        data: [
          {
            value: props.gpuTemperature
          }
        ]
      }
    ]
  };
  chart.setOption(option);
}
const updateChart = () => {
  if (!chart) return;
  chart.setOption({
    series: [
      {
        itemStyle: {
          color:props.gpuTemperature >= 90 ? '#FF6E76' :
              props.gpuTemperature >= 80 ? '#FFBF00' : '#7CFFB2',
        },
        data: [
          {
            value: props.gpuTemperature
          }
        ]
      },
      {
        itemStyle: {
          color:props.gpuTemperature >= 90 ? '#FF6E76' :
              props.gpuTemperature >= 80 ? '#FFBF00' : '#7CFFB2',
        },
        data: [
          {
            value: props.gpuTemperature
          }
        ]
      }
    ]
  });
}

watch([width, height], () => {
  chart?.resize();
})

watch(() => props.gpuTemperature, () => {
  updateChart();
}, {immediate: true})
onMounted(() => {
  nextTick().then(() => {
    initChart();
    updateChart();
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
  <div ref="chartRef" class="w-full h-50 "></div>
</template>

<style scoped>

</style>