<script setup lang="ts">
import * as echarts from 'echarts';
import { onMounted, onUnmounted, ref, watch, nextTick } from 'vue';
import { useElementSize } from '@vueuse/core';

const props = defineProps<{
  totalUsage: number;        // 当前 CPU 使用率（0-100）
  maxDataPoints?: number;    // 可选：最大显示多少个点，默认 60（推荐 60 ~ 120）
}>();

// 默认显示最近 60 个数据点（即最近 60 秒）
const maxPoints = props.maxDataPoints || 60;

// DOM 引用
const chartRef = ref<HTMLElement | null>(null);
let chart: echarts.ECharts | null;

// 数据队列
const cpuData = ref<number[]>([]);
const timeLabels = ref<string[]>([]);

// 监听容器尺寸变化
const { width, height } = useElementSize(chartRef);

// 初始化图表
const initChart = () => {
  if (!chartRef.value) return;

  chart = echarts.init(chartRef.value, null, { renderer: 'canvas' });

  const option: echarts.EChartsOption = {
    title: { text: 'CPU Usage', left: 'center' },
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'axis',
      confine: true,
      // formatter: (params: any) => {
      //   const p = params[0];
      //   return `${p.name || '现在'}<br/>CPU 使用率: <strong>${p.value}%</strong>`;
      // },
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
      data: timeLabels.value,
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
      axisLabel: { formatter: (value:number)=> value.toFixed(0) +'%', color: '#999' }
    },
    series: [
      {
        name: 'CPU(%)',
        type: 'line',
        smooth: 0.4,
        symbol: 'none',
        sampling: 'lttb',
        lineStyle: { width: 2, color: '#3b82f6' },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: 'rgba(59, 130, 246, 0.4)' },
            { offset: 1, color: 'rgba(59, 130, 246, 0)' }
          ])
        },
        emphasis: { focus: 'series' },
        data: cpuData.value
      }
    ]
  };

  chart.setOption(option);
};

// 更新数据并推入新点
const updateData = () => {
  const label = new Date().toLocaleTimeString("zh-cn",{
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });


  // 推入新数据
  cpuData.value.push(props.totalUsage);
  timeLabels.value.push(label);

  // 保持固定长度
  if (cpuData.value.length > maxPoints) {
    cpuData.value.shift();
    timeLabels.value.shift();
  }

  // 只更新数据部分，性能更好
  if (chart) {
    chart.setOption({
      xAxis: { data: timeLabels.value },
      series: [{ data: cpuData.value }]
    });
  }
};

// 监听外部传入的 totalUsage 变化（推荐每秒传一次新值）
watch(() => props.totalUsage, () => {
  updateData();
}, { immediate: false });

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