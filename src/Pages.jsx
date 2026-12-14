import Icon from './Icon.jsx'

export const slug = s => s.toLowerCase().replaceAll(' ', '-')

const P = (title, icon, intro, features, steps) => ({ title, icon, intro, features, steps })
export const pages = {
  'erp-suite': P('ERP Suite','grid','Run HR, accounts, projects and tasks from one connected system.',['Unified operations','Real-time insights','Role management','Custom integrations','Advanced reports','Scales with your team'],['Pick your modules','Import your data','Invite your team']),
  hrms: P('HRMS','users','Manage employees, payroll and attendance in one place.',['Employee records','Attendance tracking','Leave requests','Payroll runs','Payslips','HR reports'],['Add employees','Set leave and pay rules','Run payroll']),
  accounting: P('Accounting','db','Simplify invoicing, billing, expenses and financial reports.',['Invoicing','Billing','Expense tracking','Payment status','Financial reports','Role-based access'],['Set up your company','Raise invoices','Review reports']),
  chatbot: P('Chatbot','chat','Answer customers around the clock and hand over when needed.',['24/7 replies','FAQ training','Lead capture','Human handover','Chat history','Website widget'],['Add your FAQs','Put it on your site','Review chats']),
  'project-management': P('Project Management','folder','Plan, track and deliver projects on time.',['Project planning','Milestones','Team tracking','Timelines','File sharing','Progress reports'],['Create a project','Assign the team','Track progress']),
  'task-management': P('Task Management','check','Organize work, assign tasks and stay on track.',['Task boards','Assignees','Due dates','Priorities','Comments','Reminders'],['Create tasks','Assign owners','Mark them done']),
  'pro-solutions': P('Pro Solutions','gear','Software shaped around the way your business works.',['Custom modules','Integrations','Data migration','Custom reports','Onboarding','Dedicated support'],['Tell us the need','We design it','Launch together']),
  products: P('Our Products','grid','Choose only the applications you need.',[],[]),
  pricing: P('Pricing','file','Simple monthly plans. Scale whenever you grow.',[],[]),
  'about-us': P('About Us','users','We build business applications that help teams work in one place.',['All-in-one platform','Integrated and scalable','Cloud and secure','Fast and reliable','Dedicated support'],[]),
  contact: P('Contact','chat','Tell us about your business and what you need.',[],[]),
}
const prices = [['ERP Starter','4,999'],['ERP Business','14,999'],['ERP Enterprise','29,999'],['HRMS','999'],['Accounting','999'],['Project Management','1,499']]

export default function Page({ id, open }) {
  const p = pages[id]
  return (
    <div className="page">
      <section className="banner">
        <span className="badge"><Icon n={p.icon} /></span>
        <h1>{p.title}</h1><p>{p.intro}</p>
        <div className="row"><button className="btn" onClick={() => open(`${p.title} demo`)}>Book a demo</button><a className="btn ghost" href="#/">Back to home</a></div>
      </section>
      {id === 'products' && <div className="tiles">{Object.entries(pages).slice(0, 7).map(([k, v], i) =>
        <a className="card" key={k} href={`#/${k}`} style={{ '--i': i }}><span><Icon n={v.icon} /></span><h3>{v.title}</h3><p>{v.intro}</p></a>)}</div>}
      {id === 'pricing' && <div className="tiles">{prices.map(([n, v], i) =>
        <div className="card" key={n} style={{ '--i': i }}><h3>{n}</h3><p><strong>₹{v}</strong> /month</p><button className="btn" onClick={() => open(`${n} plan`)}>Get Started</button></div>)}</div>}
      {p.features.length > 0 && <section><h2>{id === 'about-us' ? 'What we stand for' : 'What you get'}</h2>
        <div className="tiles">{p.features.map((f, i) => <div className="card" key={f} style={{ '--i': i }}><span><Icon n="check" /></span><h3>{f}</h3></div>)}</div></section>}
      {p.steps.length > 0 && <section><h2>How it works</h2>
        <ol className="tiles">{p.steps.map((s, i) => <li className="card" key={s} style={{ '--i': i }}><strong>{i + 1}</strong><h3>{s}</h3></li>)}</ol></section>}
      {id === 'contact' && <div className="row"><button className="btn" onClick={() => open('Contact us')}>Send an enquiry</button></div>}
    </div>
  )
}