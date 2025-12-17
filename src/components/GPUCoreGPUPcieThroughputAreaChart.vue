<script setup lang="ts">
import * as echarts from 'echarts';
import { onMounted, onUnmounted, ref, watch, nextTick } from 'vue';
import { useElementSize } from '@vueuse/core';

const props = defineProps<{
  GPUPcieThroughputReceives: number[];
  GPUPcieThroughputSends: number[];
  timeLabels: string[];
}>();


// DOM 引用
const chartRef = ref<HTMLElement | null>(null);
let chart: echarts.ECharts | null;


// 监听容器尺寸变化
const { width, height } = useElementSize(chartRef);

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;

  chart = echarts.init(chartRef.value, null, { renderer: 'canvas' });

  const option: echarts.EChartsOption = {
    title: { text: 'GPU Pcie Throughput', left: 'center' },
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      confine: true,
      formatter: (params: any) => {
        let tooltipText = `${params[0].name || 'now'}<br/>`;
        params.forEach((item: any) => {
          const color = item.color;
          tooltipText += `<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:${color};"></span>
                      ${item.seriesName}: <strong>${item.value}</strong><br/>`;
        });
        return tooltipText;
      },
      axisPointer: {
        type: 'cross',
        label: { backgroundColor: '#6a7985' }
      }
    },
    grid: {
      left: 50,
      right: 30,
      top: 60,
      bottom: 50
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: props.timeLabels,
      axisLine: { lineStyle: { color: '#ccc' } },
      axisTick: { show: false },
      axisLabel: {
        color: '#999',
        fontSize: 12,
        // 倾斜角度：宽度 > 800px 时倾斜 30°，否则倾斜 45°（标签更不容易重叠）
        rotate: width.value > 800 ? 30 : 45,
        // 可选：如果你仍想控制显示密度，可以保留 interval
        interval: width.value > 800 ? 4 : 9, // 宽屏时可以显示更多标签
      }
    },
    yAxis: {
      type: 'value',
      // min: 0,
      // max: 100,
      splitLine: { lineStyle: { color: '#eee', type: 'dashed' } },
      axisLabel: { formatter: (value:number)=> value.toFixed(0) +'KB/S', color: '#999' }
    },
    series: [
      {
        name: 'Receive(KB/S)',
        type: 'line',
        smooth: 0.4,
        symbol: 'none',
        sampling: 'lttb',
        color: '#3b82f6',
        lineStyle: { width: 2, color: '#3b82f6' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(59, 130, 246, 0.4)' },
            { offset: 1, color: 'rgba(59, 130, 246, 0)' }
          ])
        },
        emphasis: { focus: 'series' },
        data: props.GPUPcieThroughputReceives
      },
      {
        name: 'Send(KB/S)',
        type: 'line',
        smooth: 0.4,
        symbol: 'none',
        sampling: 'lttb',
        color: '#8b5cf6',
        lineStyle: { width: 2, color: '#8b5cf6' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(139, 92, 246, 0.4)' },
            { offset: 1, color: 'rgba(59, 130, 246, 0)' }
          ])
        },
        emphasis: { focus: 'series' },
        data: props.GPUPcieThroughputSends
      }
    ]
  };

  chart.setOption(option);
};

// 更新数据并推入新点
const updateData = () => {
  // 只更新数据部分，性能更好
  if (chart) {
    chart.setOption({
      xAxis: { data: props.timeLabels },
      series: [
          { data: props.GPUPcieThroughputReceives },
          { data: props.GPUPcieThroughputSends },
      ]
    });
  }
};

// 监听外部传入的 totalUsage 变化（推荐每秒传一次新值）
watch(() =>[props.GPUPcieThroughputReceives, props.GPUPcieThroughputSends, props.timeLabels], () => {
  updateData();
}, { immediate:false });

// 容器尺寸变化时 resize
watch([width, height], () => {
  chart?.resize();
});

// 组件挂载后初始化
onMounted(() => {
  nextTick(() => {
    initChart();
    // 立即插入第一条数据，避免空图
    updateData();
  });
});

// 组件卸载时清理
onUnmounted(() => {
  if (chart) {
    chart.dispose();
    chart = null;
  }
});
</script>

<template>
  <div ref="chartRef" class="w-full h-96 min-h-64"></div>
</template>

<style scoped>
/* 暗黑模式适配（可选） */
:global(.dark) .echarts-for-vue {
  /* echarts 会在暗色背景下自动调整，你也可以强制指定 */
}
</style>