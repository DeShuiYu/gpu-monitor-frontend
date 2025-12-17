<script setup>
import {ref, watch} from "vue";
import {
  VueUiSparkline,
} from "vue-data-ui";
import "vue-data-ui/style.css";

// 正确的写法
const props = defineProps({
  totalUsage: {
    type: Number,
    required: true
  }
})

const dataset = ref(Array.from({length: 10}, (_, i) => {
  return {
    period: new Date().toLocaleTimeString(),
    value: 0
  }
}))

const config = ref({
  "debug": false,
  "loading": false,
  "responsive": true,
  "type": "line",
  "downsample": {"threshold": 1},
  "style": {
    "backgroundColor": "#f3f4f6",
    "fontFamily": "inherit",
    // "chartWidth": "100%",
    "scaleMin": null,
    "scaleMax": null,
    "padding": {"top": 12, "right": 12, "bottom": 3, "left": 0},
    "animation": {"show": false, "animationFrames": 360},
    "line": {"color": "#1f77b4", "strokeWidth": 3, "smooth": true},
    "bar": {"borderRadius": 3, "color": "#1f77b4"},
    "zeroLine": {"color": "#505050", "strokeWidth": 1},
    "plot": {"show": true, "radius": 4, "stroke": "#FFFFFF", "strokeWidth": 1},
    "verticalIndicator": {"show": true, "strokeWidth": 1.5, "color": "#1f77b4", "strokeDasharray": 3},
    "dataLabel": {
      "show": true,
      "offsetX": 0,
      "offsetY": 0,
      "position": "left",
      "fontSize": 48,
      "bold": true,
      "color": "#1A1A1A",
      "roundingValue": 1,
      "valueType": "latest",
      "prefix": "",
      "suffix": "",
      "datetimeFormatter": {
        "enable": false,
        "locale": "en",
        "useUTC": false,
        "januaryAsYear": false,
        "options": {
          "year": "yyyy",
          "month": "MMM 'yy",
          "day": "dd MMM",
          "hour": "HH:mm",
          "minute": "HH:mm:ss",
          "second": "HH:mm:ss"
        }
      }
    },
    "title": {"show": true, "textAlign": "left", "color": "#1A1A1A", "fontSize": 16, "bold": true, "text": "CPU(%)"},
    "tooltip": {
      "show": false,
      "fontSize": 14,
      "color": "#1A1A1A",
      "backgroundColor": "#FFFFFF",
      "offsetY": 0,
      "borderWidth": 0,
      "borderColor": "#E1E5E8",
      "borderRadius": 2,
      "backgroundOpacity": 100
    },
    "area": {"show": true, "useGradient": true, "opacity": 30, "color": "#1f77b4"}
  }
})
watch(() => props.totalUsage, (newval) => {
  dataset.value = [...dataset.value.slice(1), {
    period: new Date().toLocaleTimeString(),
    value: newval
  }]
})


</script>
<template>
    <VueUiSparkline :dataset="dataset" :config="config">
    </VueUiSparkline>
</template>