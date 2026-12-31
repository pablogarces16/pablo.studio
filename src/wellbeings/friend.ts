import './friend.css'

/**
 * Where it is known that a friend opened one of these pages or went on from it. Nothing is counted and nothing is sent.
 * `kind`: which kind of pet said hello, or only 'button'. Never which button, and nothing about who sent the link.
 * The privacy policy has to say what is counted before anything is.
 */
export function happened(_what: 'opened' | 'store', _kind: string) {}

const kind = document.body.dataset.kind!
happened('opened', kind)
document.getElementById('get')!.addEventListener('click', () => happened('store', kind))
