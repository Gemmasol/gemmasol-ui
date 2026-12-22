/**
 * The side navigation's collapsed state, kept in the browser
 * and applied as `data-side-nav="collapsed"` on <html>. No "use client": `SideNavStateScript` renders
 * on the server, so the attribute is set before the first paint and a collapsed rail never flickers.
 * Pages read it with Tailwind's `in-data-[side-nav=collapsed]:` variant.
 */
export const SIDE_NAV_STORAGE_KEY = "gemmasol.sideNav"

const script = `try{if(localStorage.getItem(${JSON.stringify(SIDE_NAV_STORAGE_KEY)})==="collapsed")document.documentElement.dataset.sideNav="collapsed"}catch(e){}`

/** Put once at the top of the shell, before the side navigation. The <html> needs `suppressHydrationWarning`. */
function SideNavStateScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />
}

export { SideNavStateScript }
