<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { assessments, finalAssessment } from '@/data/assessments'
import { docCategories } from '@/data/docs'
import { useLearningStore } from '@/stores/learning.store'
import type { Assessment } from '@/types/academy'
import { ArrowRight, Award, CheckCircle, ListChecks } from '@/utils/icons'

const route = useRoute()
const learn = useLearningStore()
const allAssessments: Assessment[] = [...assessments, finalAssessment]
const answers = ref<Record<string, number>>({})
const submitted = ref(false)

const selectedId = computed(() => String(route.params.id || ''))
const current = computed(() => allAssessments.find((item) => item.id === selectedId.value || item.moduleSlug === selectedId.value) || null)

const answeredCount = computed(() => current.value ? current.value.questions.filter((question) => answers.value[question.id] !== undefined).length : 0)
const score = computed(() => {
  if (!current.value || answeredCount.value !== current.value.questions.length) return 0
  const correct = current.value.questions.filter((question) => answers.value[question.id] === question.answer).length
  return Math.round((correct / current.value.questions.length) * 100)
})
const passed = computed(() => Boolean(current.value && submitted.value && score.value >= current.value.passingScore))

watch(current, () => {
  answers.value = {}
  submitted.value = false
})

function moduleTitle(slug: string) {
  return docCategories.find((category) => category.slug === slug)?.title || (slug === 'final' ? 'Academy-wide' : slug)
}

function moduleLink(slug: string) {
  const category = docCategories.find((item) => item.slug === slug)
  return category?.articles[0] ? `/learn/${slug}/${category.articles[0].slug}` : '/start'
}

function choose(questionId: string, option: number) {
  if (submitted.value) return
  answers.value[questionId] = option
}

function submit() {
  if (!current.value || answeredCount.value !== current.value.questions.length) return
  submitted.value = true
  learn.recordQuizResult({
    assessmentId: current.value.id,
    score: score.value,
    passed: passed.value,
    completedAt: new Date().toISOString(),
  })
}

function restart() {
  answers.value = {}
  submitted.value = false
}

function bestScore(id: string) {
  return learn.bestQuizResult(id)
}
</script>

<template>
  <div class="page">
    <template v-if="current">
      <header class="detail-head">
        <div class="breadcrumbs">
          <RouterLink to="/">Home</RouterLink><span>/</span>
          <RouterLink to="/assessments">Assessments</RouterLink><span>/</span>
          <span>{{ current.title }}</span>
        </div>
        <p class="eyebrow">
          {{ current.questions.length }} questions · {{ current.passingScore }}% to pass
        </p>
        <h1>{{ current.title }}</h1>
        <p class="lead">
          {{ current.description }}
        </p>
        <div class="detail-actions">
          <RouterLink to="/assessments">
            All assessments
          </RouterLink>
          <RouterLink
            v-if="current.moduleSlug !== 'final'"
            :to="moduleLink(current.moduleSlug)"
            class="secondary"
          >
            Review module <ArrowRight :size="15" />
          </RouterLink>
        </div>
      </header>

      <div
        v-if="submitted"
        class="result"
        :class="{ pass: passed }"
      >
        <Award :size="30" />
        <div>
          <h2>{{ passed ? 'Assessment passed' : 'Review and try again' }}</h2>
          <p>Score: {{ score }}% · Pass mark: {{ current.passingScore }}%</p>
        </div>
        <button @click="restart">
          Try again
        </button>
      </div>

      <section class="quiz">
        <article
          v-for="(question, index) in current.questions"
          :key="question.id"
          class="question"
        >
          <h2>
            <span>{{ index + 1 }}</span> {{ question.question }}
          </h2>
          <div class="options">
            <button
              v-for="(option, optionIndex) in question.options"
              :key="option"
              :class="{
                selected: answers[question.id] === optionIndex,
                correct: submitted && optionIndex === question.answer,
                incorrect: submitted && answers[question.id] === optionIndex && optionIndex !== question.answer,
              }"
              :disabled="submitted"
              @click="choose(question.id, optionIndex)"
            >
              <span class="marker">{{ String.fromCharCode(65 + optionIndex) }}</span>
              {{ option }}
              <CheckCircle
                v-if="submitted && optionIndex === question.answer"
                :size="16"
              />
            </button>
          </div>
          <p
            v-if="submitted"
            class="explanation"
          >
            <strong>Explanation:</strong> {{ question.explanation }}
          </p>
        </article>
      </section>

      <div class="submit-row">
        <span>{{ answeredCount }} of {{ current.questions.length }} answered</span>
        <button
          :disabled="submitted || answeredCount !== current.questions.length"
          @click="submit"
        >
          Submit assessment
        </button>
      </div>
    </template>

    <template v-else>
      <header class="page-head">
        <div>
          <p class="eyebrow">
            Knowledge checks
          </p>
          <h1>Assessments and final exam</h1>
          <p>Short quizzes check understanding after each module. The final assessment covers the full Linux security academy.</p>
          <p class="notice">
            Scores are stored locally in this browser. These checks are educational and are not accredited certifications.
          </p>
        </div>
        <Award :size="54" />
      </header>

      <RouterLink
        :to="`/assessments/${finalAssessment.id}`"
        class="final-card"
      >
        <div>
          <span class="eyebrow">Capstone check</span>
          <h2>{{ finalAssessment.title }}</h2>
          <p>{{ finalAssessment.description }}</p>
          <p class="meta">{{ finalAssessment.questions.length }} questions · {{ finalAssessment.passingScore }}% pass mark</p>
        </div>
        <div class="final-score">
          <template v-if="bestScore(finalAssessment.id)">
            <strong>{{ bestScore(finalAssessment.id)?.score }}%</strong>
            <span>{{ bestScore(finalAssessment.id)?.passed ? 'Passed' : 'Retake' }}</span>
          </template>
          <ArrowRight
            v-else
            :size="24"
          />
        </div>
      </RouterLink>

      <div class="section-head">
        <h2>Module assessments</h2>
        <span>{{ assessments.length }} available</span>
      </div>

      <section class="grid">
        <RouterLink
          v-for="item in assessments"
          :key="item.id"
          :to="`/assessments/${item.id}`"
          class="card"
        >
          <div class="card-top">
            <span class="badge"><ListChecks :size="14" /> {{ item.questions.length }} questions</span>
            <span>{{ item.passingScore }}% pass</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <div class="card-foot">
            <span>{{ moduleTitle(item.moduleSlug) }}</span>
            <span v-if="bestScore(item.id)">{{ bestScore(item.id)?.score }}%</span>
            <ArrowRight :size="16" />
          </div>
        </RouterLink>
      </section>
    </template>
  </div>
</template>

<style scoped>
.page{max-width:1080px;margin:0 auto;display:flex;flex-direction:column;gap:24px}
.page-head,.detail-head{padding:10px 0 24px;border-bottom:1px solid var(--border-light)}
.page-head{display:flex;justify-content:space-between;align-items:flex-start;gap:24px}
.page-head>svg{color:#007EA8;flex-shrink:0}
.eyebrow{font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#007EA8;margin:0 0 10px}
h1{font-size:clamp(2rem,4vw,3rem);line-height:1.1;color:#0D274D;margin:0 0 12px}
.lead{font-size:1.12rem;line-height:1.7;color:#58595B;max-width:820px;margin:0}
.notice{margin-top:12px!important;font-size:14px;padding:10px 14px;border-left:4px solid var(--color-warning);background:#FFFBEB}
.breadcrumbs{display:flex;gap:8px;flex-wrap:wrap;font-size:13px;color:#67696B;margin-bottom:16px}
.breadcrumbs a{color:#007EA8;text-decoration:none}.breadcrumbs span{color:#9FA3A7}
.detail-actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:22px}
.detail-actions a{display:inline-flex;align-items:center;gap:8px;padding:11px 16px;border-radius:4px;border:1px solid #00BCEB;background:#00BCEB;color:#062B35;font-weight:700;text-decoration:none;font-size:14px}
.detail-actions .secondary{background:#fff;color:#007EA8}
.final-card{display:flex;justify-content:space-between;align-items:center;gap:20px;background:#0D274D;color:#fff;padding:28px;text-decoration:none}
.final-card .eyebrow{color:#7FD9F2}
.final-card h2{font-size:1.5rem;margin:0 0 8px}
.final-card p{color:#C6D6E2;margin:0;line-height:1.6}
.final-card .meta{font-size:13px;margin-top:8px}
.final-score{display:flex;flex-direction:column;align-items:center;color:#00BCEB;min-width:80px}
.final-score strong{font-size:2rem}.final-score span{font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.section-head{display:flex;justify-content:space-between;align-items:center;gap:16px}
.section-head h2{font-size:1.6rem;margin:0;color:#0D274D}.section-head span{color:#67696B;font-size:14px;font-weight:700}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.card{display:flex;flex-direction:column;gap:10px;background:#fff;border:1px solid #D8DDE3;border-top:4px solid #00BCEB;padding:20px;text-decoration:none;color:inherit}
.card:hover{border-color:#00BCEB;box-shadow:0 8px 20px rgba(13,39,77,.08)}
.card-top{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#67696B}
.badge{display:inline-flex;align-items:center;gap:5px;color:#005073;background:#E7F6FB;padding:4px 8px;border-radius:999px}
.card h3{font-size:1.12rem;line-height:1.35;color:#0D274D;margin:0}
.card p{font-size:14px;line-height:1.65;color:#58595B;margin:0}
.card-foot{margin-top:auto;padding-top:14px;border-top:1px solid #E7EBF0;display:flex;align-items:center;gap:10px;color:#007EA8;font-size:12.5px;font-weight:700}
.card-foot>span:first-child{margin-right:auto;color:#67696B}
.result{display:flex;align-items:center;gap:16px;padding:20px;background:#FFFBEB;border:1px solid #F2D08C}
.result.pass{background:#EDF6E8;border-color:#9BCB7B}
.result>svg{color:#D97706}.result.pass>svg{color:#58A03D}
.result h2{margin:0 0 4px;color:#0D274D}.result p{margin:0;color:#58595B}
.result button{margin-left:auto;padding:10px 16px;border:1px solid #00BCEB;background:#fff;color:#007EA8;border-radius:4px;font-weight:700;cursor:pointer}
.quiz{display:flex;flex-direction:column;gap:16px}
.question{background:#fff;border:1px solid #D8DDE3;padding:22px}
.question h2{display:flex;gap:12px;align-items:flex-start;font-size:1.15rem;color:#0D274D;margin:0 0 16px;line-height:1.5}
.question h2 span{width:28px;height:28px;flex-shrink:0;border-radius:999px;background:#E7F6FB;color:#007EA8;display:flex;align-items:center;justify-content:center;font-size:13px}
.options{display:flex;flex-direction:column;gap:8px}
.options button{display:flex;align-items:center;gap:12px;text-align:left;padding:12px 14px;border:1px solid #D8DDE3;border-radius:4px;background:#fff;color:#4A4C4E;font-size:15px;cursor:pointer}
.options button:hover:not(:disabled){border-color:#00BCEB;background:#F4FBFD}
.options button.selected{border-color:#00BCEB;background:#E7F6FB;color:#005073;font-weight:700}
.options button.correct{border-color:#58A03D;background:#EDF6E8;color:#315C1F}
.options button.incorrect{border-color:#DC2626;background:#FEECEC;color:#8B2B2B}
.options button:disabled{cursor:default}
.marker{width:24px;height:24px;flex-shrink:0;border-radius:4px;background:#F4F7FA;color:#58595B;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800}
.options button>svg{margin-left:auto;color:#58A03D}
.explanation{margin:14px 0 0;padding:12px 14px;background:#F4F7FA;border-left:4px solid #00BCEB;color:#58595B;line-height:1.65;font-size:14px}
.submit-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:18px;background:#F7F9FB;border:1px solid #D8DDE3}
.submit-row span{color:#58595B;font-weight:700}
.submit-row button{padding:12px 20px;border:0;border-radius:4px;background:#00BCEB;color:#062B35;font-weight:800;cursor:pointer}
.submit-row button:disabled{opacity:.45;cursor:not-allowed}
@media(max-width:760px){.page-head>svg{display:none}.grid{grid-template-columns:1fr}.final-card,.submit-row{align-items:flex-start;flex-direction:column}}
</style>
