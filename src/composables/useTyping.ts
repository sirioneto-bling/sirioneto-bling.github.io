import { onMounted, onUnmounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { phrases } from '@/data/phrases'
import { useLangStore } from '@/stores/lang'

export function useTyping() {
  const langStore = useLangStore()
  const { lang } = storeToRefs(langStore)

  const typingText = ref('')
  let phraseIdx = 0
  let charIdx = 0
  let deleting = false
  let timer: ReturnType<typeof setTimeout> | null = null
  let stopped = false

  function clear() {
    if (timer) clearTimeout(timer)
    timer = null
  }

  function step() {
    if (stopped) return
    const list = phrases[lang.value]
    const cur = list[phraseIdx % list.length]

    if (!deleting) {
      if (charIdx < cur.length) {
        charIdx += 1
        typingText.value = cur.slice(0, charIdx)
        timer = setTimeout(step, 55)
      } else {
        timer = setTimeout(() => {
          deleting = true
          timer = setTimeout(step, 80)
        }, 2000)
      }
    } else if (charIdx > 0) {
      charIdx -= 1
      typingText.value = cur.slice(0, charIdx)
      timer = setTimeout(step, 35)
    } else {
      deleting = false
      phraseIdx = (phraseIdx + 1) % phrases[lang.value].length
      timer = setTimeout(step, 400)
    }
  }

  function restart() {
    clear()
    phraseIdx = 0
    charIdx = 0
    deleting = false
    typingText.value = ''
    timer = setTimeout(step, 400)
  }

  onMounted(() => {
    stopped = false
    timer = setTimeout(step, 900)
  })

  onUnmounted(() => {
    stopped = true
    clear()
  })

  watch(lang, () => restart())

  return { typingText }
}
