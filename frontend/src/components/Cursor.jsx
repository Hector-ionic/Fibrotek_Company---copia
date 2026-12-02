import { useEffect, useRef } from 'react'
import './Cursor.css'

export default function Cursor() {
  const curRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const cur  = curRef.current
    const ring = ringRef.current
    let mx = 0, my = 0, rx = 0, ry = 0

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      cur.style.left  = (mx - 7) + 'px'
      cur.style.top   = (my - 7) + 'px'
    }

    const animRing = () => {
      rx += (mx - rx) * 0.12
      ry += (my - ry) * 0.12
      ring.style.left = (rx - 20) + 'px'
      ring.style.top  = (ry - 20) + 'px'
      requestAnimationFrame(animRing)
    }
    animRing()

    document.addEventListener('mousemove', onMove)

    const selectors = 'a,button,.mini-card,.srv-card,.prod-card,.proj-slide'
    const addHover = () => {
      document.querySelectorAll(selectors).forEach(el => {
        el.addEventListener('mouseenter', () => {
          cur.style.transform   = 'scale(2.5)'
          ring.style.opacity    = '0'
        })
        el.addEventListener('mouseleave', () => {
          cur.style.transform   = 'scale(1)'
          ring.style.opacity    = '.5'
        })
      })
    }
    // slight delay so all elements are mounted
    setTimeout(addHover, 500)

    return () => document.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div id="cursor"      ref={curRef}  />
      <div id="cursor-ring" ref={ringRef} />
    </>
  )
}
