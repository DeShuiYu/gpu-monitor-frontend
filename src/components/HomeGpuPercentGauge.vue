<script setup lang="ts">
import * as echarts from 'echarts';
import {onMounted, onUnmounted, ref, watch, nextTick} from 'vue';
import {useElementSize} from '@vueuse/core';



const props = defineProps<{
  gpuUsage: number,
  gpuMemUsage: number,
}>();
const chartRef = ref<HTMLElement | null>(null);
let chart: echarts.ECharts | null = null;
const gaugeData =ref( [
  {
    value: props.gpuUsage,
    name: 'GPU(%)',
    title: {
      offsetCenter: ['-40%', '80%']
    },
    detail: {
      offsetCenter: ['-40%', '95%']
    }
  },
  {
    value: props.gpuMemUsage,
    name: 'GMEM(%)',
    title: {
      offsetCenter: ['40%', '80%']
    },
    detail: {
      offsetCenter: ['40%', '95%']
    }
  },
]);
const {width, height} = useElementSize(chartRef)

const initChart = () => {
  if (!chartRef.value) return;
  chart = echarts.init(chartRef.value, null, {renderer: 'canvas'});
  const option: echarts.EChartsOption = {
    series: [
      {
        type: 'gauge',
        anchor: {
          show: true,
          showAbove: true,
          size: 18,
          itemStyle: {
            color: '#FAC858'
          }
        },
        pointer: {
          icon:
              'path://M2.9,0.7L2.9,0.7c1.4,0,2.6,1.2,2.6,2.6v115c0,1.4-1.2,2.6-2.6,2.6l0,0c-1.4,0-2.6-1.2-2.6-2.6V3.3C0.3,1.9,1.4,0.7,2.9,0.7z',
          width: 8,
          length: '80%',
          offsetCenter: [0, '8%']
        },

        progress: {
          show: true,
          overlap: true,
          roundCap: true
        },
        axisLine: {
          roundCap: true
        },
        data: gaugeData.value,
        title: {
          fontSize: 14
        },
        detail: {
          width: 40,
          height: 14,
          fontSize: 14,
          color: '#fff',
          backgroundColor: 'inherit',
          borderRadius: 3,
          formatter: (value) => `${value.toFixed(0)}%`
        }
      }
    ]
  };
  chart.setOption(option);
}
const updateData = () => {
  gaugeData.value= [
    {
      value: props.gpuUsage,
      name: 'GPU(%)',
      title: {
        offsetCenter: ['-40%', '80%']
      },
      detail: {
        offsetCenter: ['-40%', '100%']
      }
    },
    {
      value: props.gpuMemUsage,
      name: 'GMEM(%)',
      title: {
        offsetCenter: ['40%', '80%']
      },
      detail: {
        offsetCenter: ['40%', '100%']
      }
    },
  ]
  if (chart) {
    chart.setOption({
      series: [
        {
          data: gaugeData.value
        }
      ]
    },);
  }
};

watch([width, height], () => {
  chart?.resize();
})

watch(()=>[props.gpuUsage, props.gpuMemUsage], () => {
  updateData();
}, {immediate: true})


onMounted(() => {
  nextTick().then(() => {
    initChart();
    updateData();
  })
});

onUnmounted(() => {
  if (chart) {
    chart.dispose();
    chart = null;
  }
})

</script>

<template>
    <div ref="chartRef" class="w-full h-60"></div>
</template>

<style scoped>

</style>