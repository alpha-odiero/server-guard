<script setup lang="ts">
import { ref } from 'vue'
import { Copy, Check, Play, RotateCcw } from '@/utils/icons'
const props = withDefaults(defineProps<{ title?: string; command: string; output: string; explanation?: string; caution?: string; prompt?: string }>(), { title: 'Terminal (simulated)', prompt: '$', explanation: '', caution: '' })
const shown = ref(false)
const copied = ref(false)
function runDemo(){ shown.value = true }
function reset(){ shown.value = false }
async function copyCmd(){ try { await navigator.clipboard.writeText(props.command); copied.value = true; setTimeout(()=>copied.value=false,1200) } catch {} }
</script>
<template>
  <div class="term">
    <div class="term-bar">
      <div class="dots">
        <span /><span /><span />
      </div>
      <div class="term-title">
        {{ title }}
      </div>
      <div class="term-actions">
        <button
          class="tbtn"
          :aria-label="copied?'Copied':'Copy command'"
          @click="copyCmd"
        >
          <component
            :is="copied?Check:Copy"
            :size="14"
          /><span>{{ copied?'Copied':'Copy' }}</span>
        </button>
        <button
          class="tbtn"
          aria-label="Run demonstration"
          @click="runDemo"
        >
          <Play :size="14" /><span>Run demo</span>
        </button>
        <button
          class="tbtn"
          aria-label="Reset demonstration"
          @click="reset"
        >
          <RotateCcw :size="14" /><span>Reset</span>
        </button>
      </div>
    </div>
    <div class="term-body">
      <div class="line">
        <span class="prompt">{{ prompt }}</span> <span class="cmd">{{ command }}</span>
      </div>
      <pre
        v-if="shown"
        class="output"
      >{{ output }}</pre>
      <div
        v-else
        class="placeholder"
      >
        Simulated output. Click “Run demo” to reveal the example output.
      </div>
    </div>
    <div
      v-if="explanation || caution"
      class="term-foot"
    >
      <p
        v-if="explanation"
        class="explain"
      >
        <strong>What this does:</strong> {{ explanation }}
      </p>
      <p
        v-if="caution"
        class="caution"
      >
        <strong>Caution:</strong> {{ caution }}
      </p>
    </div>
  </div>
</template>
<style scoped>
.term{border:1px solid var(--border);border-radius:12px;overflow:hidden;background:var(--code-bg);box-shadow:var(--shadow-sm);}
.term-bar{display:flex;align-items:center;gap:12px;padding:10px 12px;background:#0b1220;border-bottom:1px solid #1f2a3a;}
.dots{display:flex;gap:6px}.dots span{width:10px;height:10px;border-radius:50%;background:#334155}.dots span:nth-child(1){background:#ef4444}.dots span:nth-child(2){background:#f59e0b}.dots span:nth-child(3){background:#22c55e}
.term-title{color:#94a3b8;font-size:12px;flex:1}
.term-actions{display:flex;gap:6px;flex-wrap:wrap}
.tbtn{display:inline-flex;align-items:center;gap:6px;padding:6px 8px;background:transparent;border:1px solid #263244;color:#cbd5e1;border-radius:6px;font-size:12px;cursor:pointer}
.tbtn:hover{background:#162033;color:#f8fafc}
.term-body{padding:16px;font-family:var(--font-mono);font-size:13px;line-height:1.75;overflow-x:auto}
.line{white-space:pre-wrap;word-break:break-word}
.prompt{color:#22c55e}.cmd{color:#f8fafc}
.output{margin:12px 0 0;color:#cbd5e1;white-space:pre-wrap}
.placeholder{margin-top:12px;color:#64748b;font-family:var(--font-body)}
.term-foot{padding:12px 16px;border-top:1px solid #1f2a3a;background:#0d1524;color:#cbd5e1;font-size:13px;line-height:1.7}
.explain{margin:0}.caution{margin:8px 0 0;color:#fcd34d}
@media (max-width:700px){.term-actions span{display:none}.term-title{display:none}}
</style>
