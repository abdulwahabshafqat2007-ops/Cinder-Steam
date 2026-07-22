export default function Footer() {
  return (
    <footer className="border-t border-bg-raised mt-24">
      <div className="max-w-6xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-3 text-sm">
        <div>
          <p className="font-display italic text-lg mb-2">Cinder &amp; Steam</p>
          <p className="text-muted">418 Elm Street<br />Riverside, CA 92501</p>
        </div>
        <div>
          <p className="text-brass font-medium mb-2">Hours</p>
          <ul className="text-muted space-y-1">
            <li>Mon–Fri&nbsp;&nbsp;6:30am – 4:00pm</li>
            <li>Sat–Sun&nbsp;&nbsp;7:00am – 3:00pm</li>
          </ul>
        </div>
        <div>
          <p className="text-brass font-medium mb-2">Contact</p>
          <ul className="text-muted space-y-1">
            <li>(951) 555-0148</li>
            <li>hello@cinderandsteam.com</li>
          </ul>
        </div>
      </div>
      <div className="text-center text-xs text-muted/60 pb-6">
        © {new Date().getFullYear()} Cinder &amp; Steam Coffee Roastery
      </div>
    </footer>
  );
}
