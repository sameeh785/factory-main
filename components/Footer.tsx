export default function Footer() {
  return (
    <footer className="mt-16 border-t border-secondary/10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-sm text-secondary/70">
          <div>
            <p className="font-semibold text-secondary mb-2">Grand Tix</p>
            <p>Discover comedy shows near you. Buy tickets and have a laugh.</p>
          </div>
          <div>
            <p className="font-semibold text-secondary mb-2">Company</p>
            <ul className="space-y-1">
              <li>About</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-secondary mb-2">Support</p>
            <ul className="space-y-1">
              <li>Help Center</li>
              <li>Terms</li>
              <li>Privacy</li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-secondary mb-2">Follow</p>
            <ul className="space-y-1">
              <li>Twitter</li>
              <li>Instagram</li>
              <li>Facebook</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-xs text-secondary/60">© {new Date().getFullYear()} Grand Tix. All rights reserved.</div>
      </div>
    </footer>
  )
}


