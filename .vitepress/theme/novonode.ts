import { onBeforeUnmount, ref } from 'vue'

export const NOVONODE_CODE = 'SamDev'
export const NOVONODE_DISCOUNT = '30%'

/** Partner link with the UTM tags Novonode set up for us; `placement` says which spot on the docs sent the visitor. */
export function novonodeUrl(placement: string, path = '/games/fivem/'): string {
  return `https://novonode.com${path}?utm_source=docs&utm_medium=partner&utm_campaign=samdev&utm_content=${placement}`
}

/** Copies the code and flags it for 1.8 s; if the clipboard is refused, selects the code so it can be copied by hand. */
export function useCopyCode() {
  const copied = ref(false)
  let timer: ReturnType<typeof setTimeout> | undefined
  onBeforeUnmount(() => clearTimeout(timer))
  async function copy(event: Event) {
    try {
      await navigator.clipboard.writeText(NOVONODE_CODE)
    } catch {
      const target = (event.currentTarget as HTMLElement | null)?.querySelector('[data-code]')
      if (target) window.getSelection()?.selectAllChildren(target)
      return
    }
    copied.value = true
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = false), 1800)
  }
  return { copied, copy }
}
