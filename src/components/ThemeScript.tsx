const SCRIPT = `(function(){try{var s=localStorage.getItem('ak-theme');var light=s?s==='light':window.matchMedia('(prefers-color-scheme: light)').matches;document.documentElement.classList.toggle('light',light);}catch(e){}})();`;

/** Runs before paint so the theme never flashes. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
