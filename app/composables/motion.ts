/** true, когда в системе включено «уменьшить движение»: анимации тогда не запускаются */
export const prefersReducedMotion = () =>
  import.meta.client && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Снимает инлайн opacity и transform после анимации, чтобы дальше правил CSS.
 * Своя функция, а не cleanInlineStyles из anime.js: та возвращает стиль, бывший до старта,
 * то есть заранее выставленный opacity: 0, и блок снова пропадает.
 */
export function clearMotion(target: { targets?: unknown[] } | Element | null | undefined) {
  const els = target instanceof Element ? [target] : ((target?.targets ?? []) as Element[])
  for (const el of els) {
    if (!(el instanceof HTMLElement || el instanceof SVGElement)) continue
    el.style.removeProperty('opacity')
    el.style.removeProperty('transform')
    if (el.getAttribute('style') === '') el.removeAttribute('style')
  }
}
