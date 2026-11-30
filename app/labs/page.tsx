import Link from 'next/link';
import ProductLabTools from '@/components/ProductLabTools';

export const metadata = {
  title: 'Labs & Tools | Hitesh Vishwakarma',
  description: 'A dedicated home for product experiments, practical calculators, decision tools and field notes.'
};

const groups = [
  {
    id: 'product-lab',
    index: '01',
    title: 'Product Lab',
    intro: 'Explore product thinking through practical challenges, prioritisation and experience design.',
    links: [
      { title: 'Product challenge lab', description: 'Work through product scenarios and structured problem-solving.', href: '#product-challenge' },
      { title: 'Decision studio', description: 'Evaluate impact, confidence and effort to make clearer product decisions.', href: '#decision-studio' }
    ]
  },
  {
    id: 'utility-tools',
    index: '02',
    title: 'Utility Lab',
    intro: 'Small, useful tools for the numbers and workflows behind financial products.',
    links: [
      { title: 'Bond yield & return calculator', description: 'Estimate yield, accrued interest, coupon income and purchase outlay.', href: '/utility-lab/bonds' },
      { title: 'Product metrics calculator', description: 'Explore conversion, activation, retention and funnel drop-off.', href: '/utility-lab/product-metrics' },
      { title: 'Operations efficiency calculator', description: 'Estimate process capacity, manual effort and time released.', href: '/utility-lab/operations-efficiency' }
    ]
  },
  {
    id: 'field-notes',
    index: '03',
    title: 'Field Notes',
    intro: 'Ideas and perspectives on product, people, fintech and systems.',
    links: [
      { title: 'Ideas & perspectives', description: 'A living archive of writing and observations.', href: '/ideas' },
      { title: 'Career experience', description: 'A closer look at the work and roles behind the journey.', href: '/experience' }
    ]
  }
];

export default function LabsPage() {
  return <main className="labs-hub">
    <header className="labs-top"><Link href="/" className="labs-mark">HV<span>®</span></Link><nav><Link href="/">Portfolio</Link><Link href="/utility-lab">Utility Lab</Link><Link href="/#contact">Contact</Link></nav></header>
    <div className="labs-wrap">
      <p className="labs-kicker">A SEPARATE SPACE FOR EXPERIMENTS / TOOLS / IDEAS</p>
      <h1>Beyond the<br/><em>main story.</em></h1>
      <p className="labs-lede">The portfolio is the overview. This is where the practical tools, product experiments and supporting work live.</p>
      {groups.map(group => <section className="labs-group" id={group.id} key={group.id}>
        <div className="labs-group-head"><span>{group.index} / COLLECTION</span><h2>{group.title}</h2><p>{group.intro}</p></div>
        <div className="labs-cards">{group.links.map((item,i)=><Link className="labs-card" href={item.href} key={item.href}><small>{group.index}.{String(i+1).padStart(2,'0')}</small><h3>{item.title}</h3><p>{item.description}</p><b>Explore <span>↗</span></b></Link>)}</div>
      </section>)}
      <ProductLabTools />
      <footer className="labs-footer"><span>HITESH VISHWAKARMA · LABS & TOOLS</span><Link href="/">Return to the portfolio ↗</Link></footer>
    </div>
  </main>;
}
