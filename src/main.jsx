import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Wallet, Zap, Lock, TrendingUp, Coins, ChevronRight } from 'lucide-react';
import './styles.css';

function Button({ children, className = '', variant = 'default', ...props }) {
  return (
    <button className={`btn ${variant === 'outline' ? 'btn-outline' : variant === 'ghost' ? 'btn-ghost' : 'btn-default'} ${className}`} {...props}>
      {children}
    </button>
  );
}

function Card({ children, className = '' }) {
  return <div className={`card ${className}`}>{children}</div>;
}

export default function App() {
  const [collateral, setCollateral] = useState(5000);
  const [ltv, setLtv] = useState(45);
  const borrowAmount = useMemo(() => Math.floor((collateral * ltv) / 100), [collateral, ltv]);
  const health = useMemo(() => Math.max(1.1, 75 / ltv).toFixed(2), [ltv]);

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  };

  return (
    <div className="site">
      <div className="ambient">
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="orb orb-three" />
      </div>

      <nav className="nav">
        <motion.div initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} className="brand">
          <div className="brand-icon"><Coins size={25} /></div>
          <span>FluxCredit</span>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} className="nav-links">
          <a href="#markets">Markets</a>
          <a href="#borrow">Borrow</a>
          <a href="#security">Security</a>
          <Button className="nav-btn">Launch App</Button>
        </motion.div>
      </nav>

      <main>
        <section className="hero">
          <motion.div variants={fadeUp} initial="hidden" animate="show" className="hero-copy">
            <div className="pill"><Zap size={16} /> Instant liquidity without selling your assets</div>
            <h1>Borrow against <span>USDC</span> with clean on-chain credit.</h1>
            <p>Deposit collateral, borrow stable liquidity, and manage your position through a fast animated dashboard built for modern DeFi users.</p>
            <div className="hero-actions">
              <Button className="primary-big">Start Borrowing <ArrowRight size={20} /></Button>
              <Button variant="outline" className="secondary-big">View Markets</Button>
            </div>
            <div className="stats">
              <div><strong>$84.2M</strong><small>Supplied</small></div>
              <div><strong>6.8%</strong><small>Borrow APR</small></div>
              <div><strong>0.5s</strong><small>Quote speed</small></div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.94, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }} className="console-wrap" id="borrow">
            <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}>
              <Card className="console">
                <div className="console-head">
                  <div><p>Borrow Console</p><h2>USDC Credit Line</h2></div>
                  <div className="healthy">Healthy</div>
                </div>
                <div className="sliders">
                  <label>
                    <div><span>Collateral supplied</span><b>${collateral.toLocaleString()}</b></div>
                    <input type="range" min="1000" max="50000" step="500" value={collateral} onChange={(e) => setCollateral(Number(e.target.value))} />
                  </label>
                  <label>
                    <div><span>Loan-to-value</span><b>{ltv}%</b></div>
                    <input type="range" min="10" max="70" step="1" value={ltv} onChange={(e) => setLtv(Number(e.target.value))} />
                  </label>
                </div>
                <div className="quote-grid">
                  <div className="borrow-box"><p>Borrow up to</p><strong>${borrowAmount.toLocaleString()}</strong></div>
                  <div className="health-box"><p>Health factor</p><strong>{health}x</strong></div>
                </div>
                <Button className="full-btn">Borrow USDC Now</Button>
              </Card>
            </motion.div>
            <motion.div animate={{ rotate: [0, 7, 0], scale: [1, 1.05, 1] }} transition={{ duration: 6, repeat: Infinity }} className="audit-card">
              <ShieldCheck size={28} /><p>Audited vaults</p>
            </motion.div>
          </motion.div>
        </section>

        <section id="markets" className="markets">
          <motion.div variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} className="section-head">
            <div><p>Live markets</p><h2>Borrow with transparent terms.</h2></div>
            <Button variant="ghost" className="explore">Explore all <ChevronRight size={16} /></Button>
          </motion.div>
          <div className="market-grid">
            {[
              ['USDC Vault', 'Stable collateral', '6.8% APR', '$42.1M'],
              ['SOL Credit', 'Blue-chip collateral', '8.4% APR', '$19.7M'],
              ['ETH Credit', 'Deep liquidity', '7.9% APR', '$22.4M'],
            ].map((item, i) => (
              <motion.div key={item[0]} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <Card className="market-card">
                  <div className="market-icon">{i === 0 ? <Wallet /> : i === 1 ? <TrendingUp /> : <Lock />}</div>
                  <h3>{item[0]}</h3><p>{item[1]}</p>
                  <div className="row"><span>Borrow</span><b>{item[2]}</b></div>
                  <div className="row"><span>Liquidity</span><b>{item[3]}</b></div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="security" className="security">
          {[
            ['Non-custodial', 'Users keep control of their wallets. Smart contracts handle positions transparently.'],
            ['Risk engine', 'Every borrow position shows liquidation level, LTV, and health factor before signing.'],
            ['Fast repayments', 'Repay, top up collateral, or close positions from one simple animated dashboard.'],
          ].map(([title, text], i) => (
            <motion.div key={title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }} className="security-card">
              <div className="bar" /><h3>{title}</h3><p>{text}</p>
            </motion.div>
          ))}
        </section>

        <section className="cta-wrap">
          <motion.div initial={{ opacity: 0, scale: 0.96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="cta">
            <h2>Unlock liquidity without exiting your position.</h2>
            <p>A clean borrowing experience for USDC users, traders, and protocols that need fast capital without selling long-term holdings.</p>
            <Button className="cta-btn">Launch App</Button>
          </motion.div>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
