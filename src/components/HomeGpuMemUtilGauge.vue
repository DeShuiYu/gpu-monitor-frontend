<script setup lang="ts">


import * as echarts from 'echarts';
import { onMounted, onUnmounted, ref, watch, nextTick } from 'vue';
import { useElementSize } from '@vueuse/core';

const props = defineProps<{
  gpuMemUsage: number;
}>()

const chartRef = ref<HTMLElement | null>(null);
let chart:echarts.ECharts | null = null;

const {width, height} = useElementSize(chartRef);

const initChart =  () => {
  if(!chartRef.value)return;
  chart = echarts.init(chartRef.value, null, {renderer: 'canvas'});
  const option:echarts.EChartsOption = {
    series: [
      {
        type: 'gauge',
        startAngle: 180,
        endAngle: 0,
        min: 0,
        max: 100,
        splitNumber: 10,
        itemStyle: {
          // color: '#58D9F9',
          color:props.gpuMemUsage>=90?"#FF6E76":props.gpuMemUsage>=80?"#FFBF00":"#B19CD9",
          shadowColor: 'rgba(0,138,255,0.45)',
          shadowBlur: 10,
          shadowOffsetX: 2,
          shadowOffsetY: 2
        },
        progress: {
          show: true,
          roundCap: true,
          width: 18
        },
        pointer: {
          icon: 'path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z',
          length: '60%',
          width: 10,
          offsetCenter: [0, '5%']
        },
        axisLine: {
          roundCap: true,
          lineStyle: {
            width: 16
          }
        },
        axisTick: {
          splitNumber: 2,
          lineStyle: {
            width: 2,
            color: '#999'
          }
        },
        splitLine: {
          length: 12,
          lineStyle: {
            width: 3,
            color: '#999'
          }
        },
        axisLabel: {
          distance: 16,
          color: '#999',
          fontSize: 9
        },
        title: {
          show: false,
        },
        detail: {
          backgroundColor: '#fff',
          borderColor: '#999',
          borderWidth: 2,
          width: '70%',
          lineHeight: 30,
          height: 30,
          borderRadius: 8,
          offsetCenter: [0, '35%'],
          valueAnimation: true,
          formatter: function (value) {
            return '{value|' + value.toFixed(0) + '}{unit|%}';
          },
          rich: {
            value: {
              fontSize: 30,
              fontWeight: 'bolder',
              color: '#777'
            },
            unit: {
              fontSize: 20,
              color: '#999',
              padding: [0, 0, -20, 10]
            }
          }
        },
        data: [
          {
            value: props.gpuMemUsage,
          }
        ]
      }
    ]
  }
  chart.setOption(option);
};

const updateData = () => {
  if(!chart)return;
  chart.setOption({
      series: [
        {
          itemStyle: {
            color:props.gpuMemUsage>=90?"#FF6E76":props.gpuMemUsage>=80?"#FFBF00":"#B19CD9",
          },
          data: [
            {
              value: props.gpuMemUsage
            }
          ]
        }
      ]
  });
};

watch(()=>[props.gpuMemUsage],()=>{
  updateData();
},{immediate: true})
watch(() => [width, height], ()=>{
  chart?.resize();
})
onMounted(()=>{
  nextTick().then(()=>{
    initChart();
    updateData();
  })
});

onUnmounted(()=>{
  chart?.dispose();
});

</script>

<template>
  <div ref="chartRef" class="w-full h-60 min-h-60"></div>
</template>

<style scoped>

</style>