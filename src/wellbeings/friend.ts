import './friend.css'
import { STORE } from './store'

/**
 * A friend opened one of these pages, or went on from it to the App Store: one more in a total for the day.
 * `kind`: which kind of pet said hello, or only 'button'. Never which button, and nothing about who sent the link or who opened it.
 * The privacy policy says what is counted: change that before counting anything new.
 */
export function happened(what: 'opened' | 'store', kind: string) {
  // not while trying things out, and not while the button still leads to the waitlist
  if (location.hostname !== 'pablo.studio' || (what === 'store' && !STORE)) return
  fetch('https://pwgzfnpmddeajmufdgjm.supabase.co/rest/v1/rpc/count_one', {
    method: 'POST',
    headers: { apikey: 'sb_publishable_CjmcSRo1KDQZcuuxhisRZQ__NZNFG8f', 'Content-Type': 'application/json' },
    body: JSON.stringify({ what: what === 'opened' ? 'hello' : 'hello-store', kind }),
    // it still goes out when the page is left for the App Store
    keepalive: true,
  }).catch(() => {})
}

const kind = document.body.dataset.kind!
happened('opened', kind)
document.getElementById('get')!.addEventListener('click', () => happened('store', kind))
