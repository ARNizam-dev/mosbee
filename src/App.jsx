import { useState, useEffect } from 'react'
import Icon from './Icon.jsx'
import Page, { slug, pages } from './Pages.jsx'

const products = [
  ['users','HRMS','Manage employees, payroll, and attendance.'],
  ['db','Accounting','Simplify finance, billing, and reports.'],
  ['chat','Chatbot','Automate support and engage customers 24/7.'],
  ['folder','Project Management','Plan, track, and deliver projects efficiently.'],
  ['check','Task Management','Organize work, assign tasks, and stay on track.'],
  ['grid','Pro Solutions','Specialized solutions for unique business needs.'],
]
const erp = [
  ['Starter','4,999','Up to 10 users',['Core ERP Modules','Basic Reports','Email Support']],
  ['Business','14,999','Up to 50 users',['All ERP Modules','Advanced Reports','Role Management','Priority Support']],
  ['Enterprise','29,999','Unlimited users',['Full Feature Access','Custom Integrations','Dedicated Support','SLA & Onboarding']],
]
const apps = [
  ['HRMS','999','Per company',['Employee Management','Attendance & Leave','Payroll']],
  ['Accounting','999','Per company',['Invoicing & Billing','Expense Tracking','Financial Reports']],
  ['Project Management','1,499','Per company',['Project Planning','Task & Team Tracking','Progress Reports']],
]
const footer = {
  Products: ['ERP Suite','HRMS','Accounting','Chatbot','Project Management','Task Management','Pro Solutions'],
  Company: ['About Us','Careers','Partners','Blog'],
  Support: ['Help Center','Documentation','Contact Support','System Status'],
}

const Logo = () => <a href="#/" className="logo"><i /><i />MOSBEE</a>

const paths = { 6: 'M0 60C30 55 40 30 70 35S110 45 135 25s45-5 65-20', 3: 'M0 45C40 55 60 20 100 30S160 35 200 8' }

function Dashboard() {
  const [m, setM] = useState(6)
  return (
    <div className="dash" aria-label="ERP dashboard preview">
      <aside><Logo />{['Dashboard','ERP','HRMS','Accounting','Projects','Tasks','Reports','Settings'].map((x,i) => <span key={x} className={i ? '' : 'on'}><Icon n={['grid','db','users','file','folder','check','chart','gear'][i]} />{x}</span>)}</aside>
      <div className="main">
        <span className="admin"><Icon n="bell" /><i>A</i>Admin</span><b>ERP Dashboard</b><small>Welcome back! Here’s what’s happening today.</small>
        <div className="stats">
          {[['Total Revenue','₹24,56,000','↑ 12.8%'],['Total Employees','148','↑ 4.2%'],['Active Projects','23','↑ 15.0%'],['Open Tasks','76','↓ 6.1%']].map(([a,b,c]) =>
            <div key={a}><small>{a}</small><b>{b}</b><Icon n={a==='Total Employees'?'users':a==='Active Projects'?'layers':a==='Open Tasks'?'check':'chart'} /><small className={c[0]==='↑'?'up':'down'}>{c}</small></div>)}
        </div>
        <div className="graphs">
          <div><small className="gh">Revenue Overview<select aria-label="Period" value={m} onChange={e => setM(+e.target.value)}><option value={6}>Last 6 Months</option><option value={3}>Last 3 Months</option></select></small>
            <svg viewBox="0 0 200 70" preserveAspectRatio="none">{[10,28,46,64].map(y => <line key={y} x1="0" x2="200" y1={y} y2={y} stroke="#e8ebf5" />)}<path className="draw" pathLength="1" key={m} d={`${paths[m]}V70H0Z`} fill="#ffc91e55" stroke="#ffc91e" strokeWidth="2"/></svg><small className="months">{['Jan','Feb','Mar','Apr','May','Jun'].slice(-m).map(m => <span key={m}>{m}</span>)}</small>
          </div>
          <div><small>Task Status</small><div className="task"><div className="donut"><b>76<small>Tasks</small></b></div><ul className="legend"><li>Completed 54%</li><li>In Progress 28%</li><li>Pending 18%</li></ul></div></div>
        </div>
      </div>
    </div>
  )
}

const Plan = ({ p, hot, cta, open, yearly }) => (
  <article className={hot ? 'plan hot' : 'plan'}>
    {hot && <em>Recommended</em>}
    <h4>{p[0]}</h4><p><strong>₹{yearly ? (p[1].replace(',', '') * 10).toLocaleString('en-IN') : p[1]}</strong> /{yearly ? 'year' : 'month'}</p><small>{p[2]}</small>
    <ul>{p[3].map(f => <li key={f}>{f}</li>)}</ul>
    <button className={hot ? 'btn' : 'btn ghost'} onClick={() => open(`${p[0]} plan (${yearly ? 'yearly' : 'monthly'})`)}>{cta}</button>
  </article>
)

export default function App() {
  const [menu, setMenu] = useState(false)
  const [modal, setModal] = useState(null)
  const [sent, setSent] = useState(false)
  const [subbed, setSubbed] = useState(false)
  const [route, setRoute] = useState(location.hash.slice(2))
  useEffect(() => {
    const go = () => { setRoute(location.hash.slice(2)); setMenu(false); setModal(null); window.scrollTo({ top: 0, behavior: 'instant' }) }
    addEventListener('hashchange', go)
    return () => removeEventListener('hashchange', go)
  }, [])
  const [yearly, setYearly] = useState(false)
  const [up, setUp] = useState(false)
  useEffect(() => {
    const onScroll = () => setUp(scrollY > 500)
    addEventListener('scroll', onScroll)
    return () => removeEventListener('scroll', onScroll)
  }, [])
  const open = t => { setSent(false); setModal(t); setMenu(false) }
  const Btn = ({ t, label = 'Get Started', ghost }) => <button className={ghost ? 'btn ghost' : 'btn'} onClick={() => open(t)}>{label} →</button>

  return (
    <div id="top">
      <header>
        <Logo />
        <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
        <nav className={menu ? 'open' : ''} onClick={e => e.target.tagName === 'A' && setMenu(false)}>
          <div className="drop"><button>Products ▾</button><div>{products.map(p => <a key={p[1]} href={`#/${slug(p[1])}`}>{p[1]}</a>)}</div></div>
          <div className="drop"><button>ERP Solutions ▾</button><div><a href="#/erp-suite">Complete ERP Suite</a><a href="#/products">Individual Apps</a></div></div>
          <a href="#/pricing">Pricing</a><a href="#/about-us">About Us</a><a href="#/contact">Contact</a>
          <button onClick={() => open('Login')}><Icon n="user" /> Login</button>
          <Btn t="Get Started" />
        </nav>
      </header>

      <main key={route}>
        {pages[route] ? <Page id={route} open={open} yearly={yearly} /> : <>
        <section className="hero">
          <h1>Everything Your Business Needs.<br />All in One <span>Place.</span></h1>
          <p>A complete suite of business applications including ERP, HRMS, Accounting, Project & Task Management, and more — designed to streamline operations, boost productivity, and scale with your business.</p>
          <div className="row"><a className="btn" href="#/erp-suite">Explore ERP Suite →</a><a className="btn ghost" href="#/products">Explore Individual Products</a></div>
          <div className="stage">
            <Dashboard />
            {[['Business Growth','+12.8% ↗'],['Employees','148'],['Automation Workflows','Running smoothly'],['Productivity','+15.0% ↗']].map(([a,b],i) =>
              <div key={a} className={`float f${i}`}><Icon n={['chart','users','bell','chart'][i]} /><small>{a}</small><b>{b}</b></div>)}
          </div>
        </section>

        <ul className="strip" id="about">{[['infinity','All-in-One Platform'],['layers','Integrated & Scalable'],['cloud','Cloud & Secure'],['bolt','Fast & Reliable'],['headset','Dedicated Support']].map(([n,x]) => <li key={x}><Icon n={n} />{x}</li>)}</ul>

        <section className="products" id="products">
          <article className="suite" id="erp">
            <div className="mini" aria-hidden="true" inert=""><Dashboard /></div><span className="cube"><Icon n="layers" /></span>
            <em>★ Most Popular</em><h2>Complete<br />ERP Suite</h2>
            <p>A fully integrated business management platform with all essential modules.</p>
            <ul>{['Unified Operations','Real-time Insights','Scalable & Flexible'].map(x => <li key={x}>{x}</li>)}</ul>
            <a className="btn" href="#/erp-suite">Explore ERP Suite →</a>
          </article>
          {products.map(([icon,name,text]) =>
            <a className="card" key={name} href={`#/${slug(name)}`}><span><Icon n={icon} /></span><b>→</b><h3>{name}</h3><p>{text}</p></a>)}
        </section>

        <section id="solutions">
          <h2>Choose Your Solution</h2><p>One platform. Multiple ways to work. Pick what fits your business best.</p>
          <div className="two">
            <article className="choice dark"><span className="tile"><Icon n="layers" /></span><h3>Complete ERP Suite</h3><p>A fully integrated business management platform with all modules in one system.</p><Btn t="ERP Suite" /></article>
            <article className="choice"><span className="tile"><Icon n="grid" /></span><h3>Individual Applications</h3><p>Choose only the applications you need, with the flexibility to scale anytime.</p><Btn t="Individual Applications" /></article>
          </div>
        </section>

        <section id="pricing">
          <h2>Simple, Transparent Pricing</h2><p>Flexible plans for the complete ERP or individual applications. Scale anytime as your business grows.</p>
          <div className="toggle">{['Monthly','Yearly · 2 months free'].map((t,i) => <button key={t} aria-pressed={yearly === !!i} onClick={() => setYearly(!!i)}>{t}</button>)}</div>
          <div className="two">
            <div className="group"><h3><Icon n="layers" /> ERP Plans <small>(Complete Suite)</small></h3><div className="plans">{erp.map((p,i) => <Plan key={p[0]} p={p} hot={i===1} cta={i===2?'Contact Sales':'Get Started'} open={open} yearly={yearly} />)}</div></div>
            <div className="group"><h3><Icon n="grid" /> Individual App Plans</h3><div className="plans">{apps.map(p => <Plan key={p[0]} p={p} cta="Get Started" open={open} />)}</div></div>
          </div>
        </section>
        </>}
      </main>

      <footer id="contact">
        <div><Logo /><p>A modern suite of business applications to manage, automate, and grow your business.</p><p className="social">{['in','▶','◎','𝕏'].map(x => <span key={x}>{x}</span>)}</p></div>
        {Object.entries(footer).map(([h,l]) => <div key={h}><h4>{h}</h4>{l.map(x => pages[slug(x)] ? <a key={x} href={`#/${slug(x)}`}>{x}</a> : <button key={x} onClick={() => open(x)}>{x}</button>)}</div>)}
        <div><h4>Stay Updated</h4><p>Get product updates, tips, and offers directly to your inbox.</p>
          {subbed ? <p role="status">Demo form: connect a backend to save emails.</p> :
            <form onSubmit={e => { e.preventDefault(); setSubbed(true) }}><input type="email" required placeholder="Enter your email" aria-label="Email" /><button className="btn" aria-label="Subscribe">➤</button></form>}
        </div>
        <small>© 2026 MOSBEE. All rights reserved. {['Privacy Policy','Terms of Service','Cookie Policy'].map(x => <button key={x} onClick={() => open(x)}>{x}</button>)}</small>
      </footer>

      {up && <button className="totop" aria-label="Back to top" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>}

      {modal && <div className="overlay" onClick={() => setModal(null)}>
        <div className="modal" role="dialog" aria-modal="true" aria-label={modal} onClick={e => e.stopPropagation()}>
          <button aria-label="Close" onClick={() => setModal(null)}>✕</button>
          <h3>{modal}</h3>
          {sent ? <p>This is a demo form, so nothing was sent yet. Connect it to your backend.</p> :
            <form onSubmit={e => { e.preventDefault(); setSent(true) }}>
              <input type="email" required placeholder="Work email" aria-label="Work email" />
              {modal === 'Login' ? <input type="password" required placeholder="Password" aria-label="Password" /> : <input required placeholder="Your name" aria-label="Your name" />}
              <button className="btn">{modal === 'Login' ? 'Log in' : 'Send enquiry'}</button>
            </form>}
        </div>
      </div>}
    </div>
  )
}