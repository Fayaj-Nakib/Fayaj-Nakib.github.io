import { useId, useRef, useState } from 'react'

// Only publication-approved, flattened previews belong in this component's data.
export default function CertificatePreview({ title, previews = [] }) {
    const dialog = useRef(null)
    const trigger = useRef(null)
    const headingId = useId()
    const [index, setIndex] = useState(0)
    if (!previews.length) return null
    const preview = previews[index]
    const buttonClass = 'inline-flex min-h-11 items-center justify-center rounded-lg border border-gray-300 dark:border-gray-600 px-3 text-sm font-semibold text-gray-800 dark:text-gray-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary'
    function move(step) { setIndex(current => (current + step + previews.length) % previews.length) }
    return <>
        <button ref={trigger} type="button" className={`${buttonClass} mt-4`} onClick={() => { setIndex(0); dialog.current.showModal() }} aria-haspopup="dialog" aria-label={`View certificate: ${title}`}>View Certificate{previews.length > 1 ? ` (${previews.length})` : ''}</button>
        <dialog ref={dialog} aria-labelledby={headingId} onClose={() => trigger.current?.focus()} onKeyDown={event => {
            if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1) }
            if (event.key === 'Tab') {
                const buttons = [...dialog.current.querySelectorAll('button')]
                const first = buttons[0], last = buttons[buttons.length - 1]
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus() }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus() }
            }
        }} className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-5xl max-h-[90dvh] overflow-y-auto rounded-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-4 sm:p-6 text-gray-900 dark:text-white backdrop:bg-black/70">
            <div className="flex items-start justify-between gap-4">
                <h2 id={headingId} className="text-lg font-semibold">{title}</h2>
                <button type="button" autoFocus className={buttonClass} onClick={() => dialog.current.close()} aria-label="Close certificate preview">Close</button>
            </div>
            <p className="mt-2 mb-4 text-sm text-gray-600 dark:text-gray-300">Redacted certificate preview. Personal identifiers and signatures have been removed; this is not the original document.</p>
            {/* Static export: these are already optimized WebP files. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview.src} alt={preview.alt} width={preview.width} height={preview.height} className="mx-auto block max-h-[60dvh] w-auto max-w-full object-contain" />
            <p aria-live="polite" className="mt-3 text-sm">{preview.label} — {index + 1} of {previews.length}</p>
            {previews.length > 1 && <div className="mt-4 flex justify-between gap-3"><button type="button" className={buttonClass} onClick={() => move(-1)}>Previous certificate</button><button type="button" className={buttonClass} onClick={() => move(1)}>Next certificate</button></div>}
        </dialog>
    </>
}
