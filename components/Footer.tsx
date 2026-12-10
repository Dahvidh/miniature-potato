export function Footer() {
  const linkClass = "text-slate-400 hover:text-amber-300 transition-colors";
  return (
    <footer className="border-t border-white/10 bg-[#080E16] py-16 px-4 text-sm">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div><h4 className="font-display text-white text-base mb-3">RGLM Token</h4><ul className="space-y-2">
            <li><a href="/#stats" className={linkClass}>Token Overview</a></li><li><a href="/#ecosystem" className={linkClass}>Token Utility</a></li><li><a href="/#stats" className={linkClass}>Tokenomics</a></li><li><a href="/whitepaper" className={linkClass}>Whitepaper</a></li>
          </ul></div>
          <div><h4 className="font-display text-white text-base mb-3">Token Information</h4><ul className="space-y-2">
            <li><a href="https://amoy.polygonscan.com/token/0x3772127AcBD138f86fabcb2341860956b9190346" target="_blank" rel="noreferrer" className={linkClass}>RGLM Contract</a></li><li><a href="https://amoy.polygonscan.com/address/0xfe192ee4ace2d9848adb7f2aad874619ba410492" target="_blank" rel="noreferrer" className={linkClass}>Presale Contract</a></li><li><a href="/whitepaper#token-distribution" className={linkClass}>Token Distribution</a></li><li><a href="/whitepaper#risks" className={linkClass}>Risks & Disclosures</a></li>
          </ul></div>
          <div><h4 className="font-display text-white text-base mb-3">RGLM Resources</h4><ul className="space-y-2">
            <li><a href="/whitepaper" className={linkClass}>Read Whitepaper</a></li><li><a href="/whitepaper#presale" className={linkClass}>Presale Details</a></li><li><a href="/#lore" className={linkClass}>Regalium Roadmap</a></li><li><a href="/#trailer" className={linkClass}>Regalium Updates</a></li>
          </ul></div>
          <div><h4 className="font-display text-white text-base mb-3">The Regalium Economy</h4><ul className="space-y-2">
            <li><a href="/#ecosystem" className={linkClass}>Game Utility</a></li><li><a href="/#stats" className={linkClass}>Fixed Supply</a></li><li><a href="/whitepaper#allocation" className={linkClass}>Allocation Model</a></li><li><a href="/whitepaper#risks" className={linkClass}>Token Disclosures</a></li>
          </ul></div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Regalium. All rights reserved.</p><p>RGLM — The utility token powering the Regalium gaming ecosystem.</p>
        </div>
      </div>
    </footer>
  );
}
