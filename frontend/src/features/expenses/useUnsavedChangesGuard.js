import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const GUARD = '__settleupGuard'

/**
 * Asks before leaving a form with unsaved changes. The app uses <BrowserRouter>, where
 * react-router's useBlocker is not available, so this covers the three ways out by hand:
 *  - closing or reloading the tab: the browser's own "Leave site?" prompt (beforeunload);
 *  - clicking any in-app link (navbar, breadcrumb, Cancel): intercepted before the router sees it;
 *  - the browser Back button: a guard history entry is pushed while dirty, so Back lands on it
 *    and we can ask first.
 *
 * Returns `{ prompt, confirm, cancel, leave }`: render a dialog while `prompt` is true; call
 * `leave(to)` to navigate away on purpose (e.g. after saving) without being asked.
 */
export default function useUnsavedChangesGuard(dirty) {
  const navigate = useNavigate()
  const [pending, setPending] = useState(null) // { kind: 'link', href } | { kind: 'back' }
  const dirtyRef = useRef(dirty)
  const pushedRef = useRef(false)
  const bypassRef = useRef(false)

  useEffect(() => {
    dirtyRef.current = dirty
    if (dirty && !pushedRef.current && !bypassRef.current) {
      // Same URL and router state, so the router does not notice; only Back is affected.
      window.history.pushState({ ...window.history.state, [GUARD]: true }, '')
      pushedRef.current = true
    }
  }, [dirty])

  useEffect(() => {
    const onBeforeUnload = (e) => {
      if (!dirtyRef.current || bypassRef.current) return
      e.preventDefault()
      e.returnValue = ''
    }

    const onClick = (e) => {
      if (!dirtyRef.current || bypassRef.current) return
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest?.('a[href]')
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin) return
      const href = url.pathname + url.search + url.hash
      if (href === window.location.pathname + window.location.search + window.location.hash) return
      e.preventDefault()
      e.stopPropagation()
      setPending({ kind: 'link', href })
    }

    const onPopState = () => {
      if (!pushedRef.current || bypassRef.current) return
      // Back popped our guard entry; we are still on this page.
      pushedRef.current = false
      if (dirtyRef.current) setPending({ kind: 'back' })
      else window.history.back() // form was emptied again: let Back work in one press
    }

    window.addEventListener('beforeunload', onBeforeUnload)
    document.addEventListener('click', onClick, true) // capture: runs before the router's Link
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      document.removeEventListener('click', onClick, true)
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  /** Navigate away without asking. Replaces the guard entry so Back does not hit it later. */
  const leave = useCallback(
    (to) => {
      bypassRef.current = true
      const replace = pushedRef.current
      pushedRef.current = false
      navigate(to, { replace })
    },
    [navigate],
  )

  const confirm = useCallback(() => {
    const action = pending
    setPending(null)
    if (!action) return
    if (action.kind === 'link') leave(action.href)
    else {
      bypassRef.current = true
      window.history.back()
    }
  }, [pending, leave])

  const cancel = useCallback(() => {
    if (pending?.kind === 'back' && dirtyRef.current && !pushedRef.current) {
      window.history.pushState({ ...window.history.state, [GUARD]: true }, '')
      pushedRef.current = true
    }
    setPending(null)
  }, [pending])

  return { prompt: pending != null, confirm, cancel, leave }
}
