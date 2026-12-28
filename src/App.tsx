import React, { useEffect, useState } from 'react';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import DcSubpage from './components/DcSubpage';
import ProductCatalogue from './components/ProductCatalouge';
import treeBaseImg from './assets/tree-base.webp';
import treeLitImg from './assets/tree-lit.webp';

const DC_ROUTES: Record<string, string> = {
  '/how-we-work': 'How-We-Work.dc.html',
  '/agents': 'Agents.dc.html',
  '/industries': 'Industries.dc.html',
  '/private-equity': 'Private-Equity.dc.html',
  '/cfo-transformation': 'CFO-Transformation.dc.html',
  '/o2c-command-center': 'O2C-Command-Center.dc.html',
  '/get-your-value-tree': 'Value-Tree.dc.html',
  '/sample-value-tree': 'Sample-Value-Tree.dc.html',
  '/contact-us': 'Contact.dc.html',
  '/privacy': 'Privacy.dc.html',
};

function normalizePath(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  return clean || '/';
}

type LeverKey = 'price' | 'keep' | 'sell' | 'new' | 'cost' | 'cloud' | 'paid' | 'idle';
type WorkKey = 'keep' | 'paid' | 'price';

interface LeverItem {
  k: LeverKey;
  title: string;
  agent: string;
  whatItMoves: string;
  worth: string;
  top: number;
  leak: string;
  does: string[];
  who: string;
  kpi: string;
  calc: string;
  cash: boolean;
  flow: string;
}

const LEVERS: LeverItem[] = [
  {
    k: 'price',
    title: 'Guardrails on every discount',
    agent: 'Pricing & Unit-Economics Agent',
    whatItMoves: 'Price you actually collect',
    worth: '£3.75m',
    top: 4,
    leak: 'Discounts are agreed deal by deal. List price, real price and cost to serve are rarely seen in one place.',
    does: [
      'Starts from list price and lists every discount',
      'Puts the cost to serve against each product and deal',
      'Shows the margin left and flags deals below the floor',
    ],
    who: 'The commercial lead sets the price floor and approves exceptions.',
    kpi: 'realised price',
    calc: '1.5% of £250m in sales',
    cash: false,
    flow: 'M696 31H729V124H762M938 124H965V232.5H992',
  },
  {
    k: 'keep',
    title: 'Early warning on renewals',
    agent: 'Churn Early-Warning and Customer Retention Agents',
    whatItMoves: 'Customers you keep',
    worth: '£2.46m',
    top: 66,
    leak: 'Churn is usually spotted when the customer serves notice, and by then most of the value has gone.',
    does: [
      'Reads usage, support and renewal data every day',
      'Scores each account and says why it is at risk',
      'Drafts an offer and sends it to the account owner',
    ],
    who: 'The account owner decides the offer and makes the call.',
    kpi: 'gross revenue retention',
    calc: '1.64% of sales kept, at a 60% contribution',
    cash: false,
    flow: 'M696 93H729V124H762M938 124H965V232.5H992',
  },
  {
    k: 'sell',
    title: 'One good offer per renewal',
    agent: 'Cross-sell at Renewal Agent',
    whatItMoves: 'More sold to customers you have',
    worth: '£2.25m',
    top: 128,
    leak: 'Offers tend to be generic, and they ignore how much risk is already sitting on the renewal.',
    does: [
      'Lists every account that is due to renew',
      'Scores the fit and sizes one offer for each account',
      'Ranks who to work first, region by region',
    ],
    who: 'The account owner decides the offer and the price.',
    kpi: 'expansion at renewal',
    calc: '1.5% more sales, at a 60% contribution',
    cash: false,
    flow: 'M696 155H729V124H762M938 124H965V232.5H992',
  },
  {
    k: 'new',
    title: 'Spend moved to what wins customers',
    agent: 'Partner Channel and Marketing Spend Agents',
    whatItMoves: 'New customers won',
    worth: '£1.02m',
    top: 190,
    leak: 'Partner fees and marketing budgets grow on the strength of announcements, not results.',
    does: [
      'Separates the deals partners brought in from those they only helped',
      'Compares return across campaigns, events and partners',
      'Proposes where the next pound should go',
    ],
    who: 'Sales and marketing leads decide what to scale, hold or stop.',
    kpi: 'new customers per £ spent',
    calc: '0.68% more sales, at a 60% contribution',
    cash: false,
    flow: 'M696 217H729V124H762M938 124H965V232.5H992',
  },
  {
    k: 'cost',
    title: 'Processes redesigned around agents',
    agent: 'AI Savings, Process Redesign and Savings Plan Agents',
    whatItMoves: 'Cost of running the business',
    worth: '£3.87m',
    top: 252,
    leak: 'AI savings are usually quoted as 20 to 30%, with no link to where the cost actually sits.',
    does: [
      'Costs every process from the ledger',
      'Redraws the process, with agents on the routine steps',
      'Checks contracts to see what can really be banked, and when',
    ],
    who: 'Function heads approve each design. Finance owns the cost base.',
    kpi: 'cost per process',
    calc: '5.2% of £75m addressable operating cost',
    cash: false,
    flow: 'M696 279H729V279H762M938 279H965V232.5H992',
  },
  {
    k: 'cloud',
    title: 'True-up warnings before the bill',
    agent: 'Cloud Commitment Agent',
    whatItMoves: 'Cloud and IT spend',
    worth: '£1.50m',
    top: 314,
    leak: 'Commitments are signed on a forecast, and the shortfall arrives later as a bill.',
    does: [
      'Maps every cloud bill to a product and a contract',
      'Forecasts usage up to the next commitment date',
      'Warns of a true-up while there is still time to act',
    ],
    who: 'The technology lead moves workloads or reopens the contract.',
    kpi: 'commitment used',
    calc: '12% of £12.5m cloud and IT spend',
    cash: false,
    flow: 'M696 341H729V341H762M938 341H965V232.5H992',
  },
  {
    k: 'paid',
    title: 'Every account chased, every day',
    agent: 'Order-to-Cash Agents',
    whatItMoves: 'Getting paid sooner',
    worth: '£5.48m',
    top: 402,
    leak: 'Overdue balances and credit risk are still managed by hand, so small accounts are rarely chased.',
    does: [
      'Scores each customer and proposes a credit limit',
      'Raises invoices and chases every account daily',
      'Matches payments on the day they land',
    ],
    who: 'Credit and finance leads approve limits, terms and write-offs.',
    kpi: 'days sales outstanding',
    calc: '8 days of £250m in sales',
    cash: true,
    flow: 'M696 429H729V429H762M938 429H965V460H992',
  },
  {
    k: 'idle',
    title: 'One view of cash and headroom',
    agent: 'Cash & Covenant Agent',
    whatItMoves: 'Cash sitting idle',
    worth: '£2.50m',
    top: 464,
    leak: 'Cash sits across many entities, some of it restricted, and nobody sees it in one place.',
    does: [
      'Reads bank feeds and ledger balances by entity',
      'Runs covenant tests exactly as the loan agreement writes them',
      'Forecasts 13 weeks ahead and flags the tight points',
    ],
    who: 'The CFO and treasury decide what to move and what to tell lenders.',
    kpi: 'cash you can deploy',
    calc: '1% of £250m in sales',
    cash: true,
    flow: 'M696 491H729V491H762M938 491H965V460H992',
  },
];

interface WorkStep {
  lane: 'Your systems' | 'Agents' | 'Your people' | 'Your accounts';
  title: string;
  body: string;
  left: number;
  top: number;
}

interface WorkExample {
  k: WorkKey;
  label: string;
  svgPath: string;
  steps: WorkStep[];
  todayText: string;
  worthText: string;
  worthColor: string;
}

const LANE_COLORS: Record<WorkStep['lane'], { border: string; bg: string; title: string }> = {
  'Your systems': { border: '#8F9892', bg: '#151A17', title: '#8F9892' },
  Agents: { border: '#34D399', bg: '#0F2A20', title: '#34D399' },
  'Your people': { border: '#F1E27A', bg: '#2A2813', title: '#F1E27A' },
  'Your accounts': { border: '#F3F5F1', bg: '#1B211D', title: '#F3F5F1' },
};

const WORK_EXAMPLES: WorkExample[] = [
  {
    k: 'keep',
    label: 'Keep a customer',
    svgPath: 'M320 67H327V201H334M532 201H539V201H546M744 201H751V335H758M956 335H963V469H970',
    steps: [
      {
        lane: 'Your systems',
        title: 'CRM and usage data',
        body: 'A renewal is five months out. Usage has slipped and two tickets are open.',
        left: 122,
        top: 9,
      },
      {
        lane: 'Agents',
        title: 'Churn Early-Warning Agent',
        body: 'Scores the account, gives the reasons and the value at risk.',
        left: 334,
        top: 143,
      },
      {
        lane: 'Agents',
        title: 'Customer Retention Agent',
        body: 'Drafts an offer that fits the problem, for the owner.',
        left: 546,
        top: 143,
      },
      {
        lane: 'Your people',
        title: 'Account owner',
        body: 'Changes the offer, agrees the price and calls the customer.',
        left: 758,
        top: 277,
      },
      {
        lane: 'Your accounts',
        title: 'Revenue retention',
        body: 'The renewal closes, and the saving is logged once.',
        left: 970,
        top: 411,
      },
    ],
    todayText: 'Today, churn is noticed when the customer serves notice.',
    worthText: '£2.46m a year',
    worthColor: '#34D399',
  },
  {
    k: 'paid',
    label: 'Get paid sooner',
    svgPath: 'M320 67H327V201H334M532 201H539V335H546M744 335H751V201H758M956 201H963V469H970',
    steps: [
      {
        lane: 'Your systems',
        title: 'ERP and bank feed',
        body: 'A new order lands from a customer who has started paying later.',
        left: 122,
        top: 9,
      },
      {
        lane: 'Agents',
        title: 'Credit Scoring Agent',
        body: 'Scores the customer again and proposes a lower limit.',
        left: 334,
        top: 143,
      },
      {
        lane: 'Your people',
        title: 'Credit lead',
        body: 'Approves the limit, or keeps the old one and says why.',
        left: 546,
        top: 277,
      },
      {
        lane: 'Agents',
        title: 'Collections Agent',
        body: 'Chases every open invoice. Passes on only what needs a person.',
        left: 758,
        top: 143,
      },
      {
        lane: 'Your accounts',
        title: 'Days sales outstanding',
        body: 'Payments are matched the day they land, and the days come down.',
        left: 970,
        top: 411,
      },
    ],
    todayText: 'Today, small overdue accounts wait until somebody has time.',
    worthText: '£5.48m of cash, once',
    worthColor: '#67D7EE',
  },
  {
    k: 'price',
    label: 'Hold the price',
    svgPath: 'M320 67H327V201H334M532 201H539V201H546M744 201H751V335H758M956 335H963V469H970',
    steps: [
      {
        lane: 'Your systems',
        title: 'Price book and contracts',
        body: 'A rep asks for a discount on a three-year deal.',
        left: 122,
        top: 9,
      },
      {
        lane: 'Agents',
        title: 'Pricing & Unit-Economics Agent',
        body: 'Takes off discounts and cost to serve, and shows the margin left.',
        left: 334,
        top: 143,
      },
      {
        lane: 'Agents',
        title: 'Competitive & Pricing Agent',
        body: 'Checks the price against what rivals charge.',
        left: 546,
        top: 143,
      },
      {
        lane: 'Your people',
        title: 'Commercial lead',
        body: 'Approves it, or holds the floor and offers something else.',
        left: 758,
        top: 277,
      },
      {
        lane: 'Your accounts',
        title: 'Realised price',
        body: 'The agreed price goes to the quote and is tracked against list.',
        left: 970,
        top: 411,
      },
    ],
    todayText: 'Today, the real margin on a deal shows up at quarter end.',
    worthText: '£3.75m a year',
    worthColor: '#34D399',
  },
];

const ArrowRightIcon = ({ stroke = 'currentColor', strokeWidth = 2 }: { stroke?: string; strokeWidth?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke={stroke}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

const DecisionDiamond = () => (
  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" style={{ flex: 'none' }}>
    <rect x="3" y="3" width="10" height="10" transform="rotate(45 8 8)" fill="#F1E27A" />
  </svg>
);

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [vw, setVw] = useState<number>(() =>
    typeof document !== 'undefined' ? document.documentElement.clientWidth || window.innerWidth : 1440
  );
  const [company, setCompany] = useState('');
  const [leverKey, setLeverKey] = useState<LeverKey>('price');
  const [workKey, setWorkKey] = useState<WorkKey>('keep');

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
    };
    const onDocClick = (ev: MouseEvent) => {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) {
        return;
      }
      const target = ev.target as Element | null;
      const anchor = target?.closest?.('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      const rawHref = anchor.getAttribute('href');
      if (!rawHref || rawHref.startsWith('mailto:') || rawHref.startsWith('tel:')) return;

      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      const nextPath = normalizePath(url.pathname);
      if (nextPath !== '/' && nextPath !== '/product-catalogue' && !DC_ROUTES[nextPath]) {
        return;
      }

      ev.preventDefault();
      const targetUrl = nextPath + url.hash;
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }
      setPathname(nextPath);

      if (url.hash.length > 1) {
        const id = decodeURIComponent(url.hash.slice(1));
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 40);
      } else {
        window.scrollTo(0, 0);
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onDocClick);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onDocClick);
    };
  }, []);

  useEffect(() => {
    if (pathname === '/') {
      document.title = 'AgentForge: Advanced Agentic Workflows Platform';
    } else if (pathname === '/product-catalogue') {
      document.title = 'Product catalogue | AgentForge';
    }
  }, [pathname]);

  useEffect(() => {
    const fit = () => {
      const w = document.documentElement.clientWidth || window.innerWidth;
      setVw((prev) => (w !== prev ? w : prev));
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  if (pathname === '/product-catalogue') {
    return (
      <div
        style={{
          fontFamily: 'Inter, system-ui, sans-serif',
          fontSize: '17px',
          lineHeight: 1.55,
          color: '#F3F5F1',
          background: '#0a0a0a',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <SiteHeader active="catalogue" />
        <main style={{ flex: 1, width: '100%' }}>
          <ProductCatalogue />
        </main>
        <SiteFooter />
      </div>
    );
  }

  const dcFile = DC_ROUTES[pathname];
  if (dcFile) {
    return <DcSubpage file={dcFile} initialCompany={company.trim()} />;
  }

  const wide = vw >= 1060;
  const narrow = !wide;
  const inner = Math.min(1248, vw) - 2 * Math.min(40, vw * 0.034) - 4;
  const zoom = wide ? Math.min(1, (inner - 36) / 1168) : 1;
  const labels = vw >= 560;

  const sel = LEVERS.find((x) => x.k === leverKey) ?? LEVERS[0];
  const tone = sel.cash ? '#67D7EE' : '#34D399';
  const activeWork = WORK_EXAMPLES.find((x) => x.k === workKey) ?? WORK_EXAMPLES[0];

  const trimmedName = company.trim();
  const cta = trimmedName
    ? `Grow the tree for ${trimmedName.length > 18 ? `${trimmedName.slice(0, 17)}…` : trimmedName}`
    : 'Get your value tree';

  return (
    <div
      style={{
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: '17px',
        lineHeight: 1.55,
        color: '#F3F5F1',
        background: '#090B0A',
      }}
    >
      <SiteHeader active="none" />

      <main
        style={{
          maxWidth: '1248px',
          margin: '0 auto',
          boxSizing: 'border-box',
          borderLeft: '1px solid #242B27',
          borderRight: '1px solid #242B27',
        }}
      >
        {/* Introduction / Hero */}
        <section
          aria-label="Introduction"
          style={{
            borderBottom: '1px solid #242B27',
            padding: 'clamp(40px, 4.4vw, 64px) clamp(20px, 3.4vw, 40px) clamp(40px, 4vw, 56px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(440px, 100%), 1fr))',
            gap: '40px 32px',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', minWidth: 0 }}>
            <h1
              style={{
                margin: 0,
                fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 'clamp(42px, 5vw, 70px)',
                lineHeight: 1.02,
                letterSpacing: '-0.045em',
                textWrap: 'balance',
              }}
            >
              Most companies still can’t see AI in their profits
            </h1>
            <p
              style={{
                margin: 0,
                maxWidth: '33em',
                fontSize: '19px',
                lineHeight: 1.5,
                color: '#AEB6B0',
              }}
            >
              Nearly nine in ten organisations now use AI regularly, yet only 37% say it has added to their earnings. We find where it can add profit and cash in yours, test that on your own data, and put agents to work with your team in control.
            </p>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
                padding: '7px',
                border: '1px solid #56605A',
                borderRadius: '12px',
                background: '#0F1311',
                maxWidth: '560px',
                boxSizing: 'border-box',
              }}
            >
              <label
                htmlFor="company"
                style={{
                  position: 'absolute',
                  width: '1px',
                  height: '1px',
                  overflow: 'hidden',
                  clipPath: 'inset(50%)',
                }}
              >
                Company name
              </label>
              <input
                id="company"
                type="text"
                autoComplete="organization"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company name"
                style={{
                  flex: '1 1 190px',
                  minWidth: 0,
                  height: '52px',
                  boxSizing: 'border-box',
                  padding: '0 14px',
                  border: 0,
                  background: 'transparent',
                  color: '#F3F5F1',
                  font: '500 17px Inter, system-ui, sans-serif',
                }}
              />
              <a
                href="/get-your-value-tree"
                style={{
                  flex: '1 0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  minHeight: '52px',
                  padding: '0 22px',
                  boxSizing: 'border-box',
                  borderRadius: '8px',
                  background: '#34D399',
                  color: '#06100B',
                  fontSize: '16px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                {cta}
              </a>
            </div>
            <p
              style={{
                margin: '-10px 0 0',
                maxWidth: '34em',
                fontSize: '15px',
                lineHeight: 1.5,
                color: '#AEB6B0',
              }}
            >
              You get a value tree for that company: where AI could add profit and cash, sized branch by branch, with the agent and the decision behind each one. We build it from public data.{' '}
              <a href="/sample-value-tree" data-event="sample_viewed">
                See a sample
              </a>
            </p>
            <p style={{ margin: '-12px 0 0', fontSize: '14px', lineHeight: 1.45, color: '#8F9892' }}>
              Survey of 1,719 people in 97 countries:{' '}
              <a
                href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai"
                style={{ color: '#8F9892' }}
              >
                McKinsey, The State of AI, August 2026
              </a>
              .
            </p>
          </div>

          <figure style={{ margin: 0, minWidth: 0 }}>
            <div style={{ position: 'relative', width: '100%', aspectRatio: '720 / 640' }}>
              <img
                src={treeBaseImg}
                alt="A tree drawn in typed characters. Its eight branches are the places AI can add value"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              />
              <img
                className="lit"
                src={treeLitImg}
                alt=""
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              />
              {labels && (
                <>
                  <div
                    style={{
                      position: 'absolute',
                      right: '77.6%',
                      top: '10.3%',
                      transform: 'translateY(-50%)',
                      padding: '4px 8px',
                      background: '#090B0A',
                      fontSize: '14px',
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      textAlign: 'right',
                      color: '#D3D9D4',
                    }}
                  >
                    Operating cost
                    <strong style={{ display: 'block', fontSize: '18px', fontWeight: 600, color: '#34D399' }}>
                      £3.87m
                    </strong>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      right: '79.6%',
                      top: '27.5%',
                      transform: 'translateY(-50%)',
                      padding: '4px 8px',
                      background: '#090B0A',
                      fontSize: '14px',
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      textAlign: 'right',
                      color: '#D3D9D4',
                    }}
                  >
                    Cloud and IT
                    <strong style={{ display: 'block', fontSize: '18px', fontWeight: 600, color: '#34D399' }}>
                      £1.50m
                    </strong>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      right: '79.6%',
                      top: '44.7%',
                      transform: 'translateY(-50%)',
                      padding: '4px 8px',
                      background: '#090B0A',
                      fontSize: '14px',
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      textAlign: 'right',
                      color: '#D3D9D4',
                    }}
                  >
                    Paid sooner
                    <strong style={{ display: 'block', fontSize: '18px', fontWeight: 600, color: '#67D7EE' }}>
                      £5.48m
                    </strong>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      right: '77.6%',
                      top: '61.9%',
                      transform: 'translateY(-50%)',
                      padding: '4px 8px',
                      background: '#090B0A',
                      fontSize: '14px',
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      textAlign: 'right',
                      color: '#D3D9D4',
                    }}
                  >
                    Idle cash
                    <strong style={{ display: 'block', fontSize: '18px', fontWeight: 600, color: '#67D7EE' }}>
                      £2.50m
                    </strong>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: '77.6%',
                      top: '10.3%',
                      transform: 'translateY(-50%)',
                      padding: '4px 8px',
                      background: '#090B0A',
                      fontSize: '14px',
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      textAlign: 'left',
                      color: '#D3D9D4',
                    }}
                  >
                    Price
                    <strong style={{ display: 'block', fontSize: '18px', fontWeight: 600, color: '#34D399' }}>
                      £3.75m
                    </strong>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: '79.6%',
                      top: '27.5%',
                      transform: 'translateY(-50%)',
                      padding: '4px 8px',
                      background: '#090B0A',
                      fontSize: '14px',
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      textAlign: 'left',
                      color: '#D3D9D4',
                    }}
                  >
                    Customers kept
                    <strong style={{ display: 'block', fontSize: '18px', fontWeight: 600, color: '#34D399' }}>
                      £2.46m
                    </strong>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: '79.6%',
                      top: '44.7%',
                      transform: 'translateY(-50%)',
                      padding: '4px 8px',
                      background: '#090B0A',
                      fontSize: '14px',
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      textAlign: 'left',
                      color: '#D3D9D4',
                    }}
                  >
                    Sold to the base
                    <strong style={{ display: 'block', fontSize: '18px', fontWeight: 600, color: '#34D399' }}>
                      £2.25m
                    </strong>
                  </div>
                  <div
                    style={{
                      position: 'absolute',
                      left: '77.6%',
                      top: '61.9%',
                      transform: 'translateY(-50%)',
                      padding: '4px 8px',
                      background: '#090B0A',
                      fontSize: '14px',
                      lineHeight: 1.3,
                      whiteSpace: 'nowrap',
                      textAlign: 'left',
                      color: '#D3D9D4',
                    }}
                  >
                    New customers
                    <strong style={{ display: 'block', fontSize: '18px', fontWeight: 600, color: '#34D399' }}>
                      £1.02m
                    </strong>
                  </div>
                </>
              )}
            </div>
            <figcaption style={{ paddingTop: '10px', textAlign: 'center', fontSize: '14px', color: '#AEB6B0' }}>
              What AI could add at a company with £250m in sales.{' '}
              <span style={{ color: '#34D399' }}>Green is EBITDA a year</span>,{' '}
              <span style={{ color: '#67D7EE' }}>blue is one-off cash</span>. Illustrative.
            </figcaption>
          </figure>
        </section>

        {/* Where to start */}
        <section
          id="start"
          aria-label="Where to start"
          style={{
            borderBottom: '1px solid #242B27',
            padding: 'clamp(60px, 6.4vw, 92px) clamp(20px, 3.4vw, 40px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
            <h2
              style={{
                margin: 0,
                maxWidth: '21em',
                fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 'clamp(30px, 3.3vw, 46px)',
                lineHeight: 1.12,
                letterSpacing: '-0.028em',
                textWrap: 'balance',
              }}
            >
              Start where you sit.
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: '38em',
                fontSize: 'clamp(18px, 1.45vw, 21px)',
                lineHeight: 1.5,
                color: '#AEB6B0',
              }}
            >
              Three ways in. Each one goes straight to the numbers that matter in your role.
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              borderLeft: '1px solid #242B27',
              borderTop: '1px solid #242B27',
            }}
          >
            {/* Card 1: Industry leaders */}
            <article
              style={{
                flex: '1 1 320px',
                minWidth: 0,
                boxSizing: 'border-box',
                padding: '28px clamp(20px, 2.2vw, 28px) 32px',
                borderRight: '1px solid #242B27',
                borderBottom: '1px solid #242B27',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                  fontWeight: 500,
                  fontSize: '25px',
                  lineHeight: 1.18,
                  letterSpacing: '-0.02em',
                }}
              >
                Industry leaders.{' '}
                <span style={{ color: '#8F9892' }}>
                  Find the AI opportunities in your revenue, margin and cash.
                </span>
              </h3>
              <p style={{ margin: 0, color: '#AEB6B0' }}>
                Four drivers for your sector, the agent on each one, and what each is worth at your size.
              </p>
              <div className="rfig" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ minHeight: '190px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
                    {[
                      { label: 'Price', width: '17%', color: '#34D399', val: '£5.3m' },
                      { label: 'Cost of sales', width: '28%', color: '#34D399', val: '£8.8m' },
                      { label: 'Stores', width: '16%', color: '#34D399', val: '£5.0m' },
                      { label: 'Central costs', width: '34%', color: '#34D399', val: '£10.6m' },
                      { label: 'Working capital', width: '100%', color: '#67D7EE', val: '£31.0m' },
                      { label: 'Capex, leases', width: '13%', color: '#67D7EE', val: '£4.0m' },
                    ].map((row) => (
                      <div
                        key={row.label}
                        style={{
                          display: 'grid',
                          gridTemplateColumns: '112px minmax(0, 1fr) 74px',
                          gap: '12px',
                          alignItems: 'center',
                          fontSize: '14px',
                          lineHeight: 1.3,
                        }}
                      >
                        <span>{row.label}</span>
                        <span style={{ display: 'block', height: '12px', width: row.width, background: row.color }} />
                        <span style={{ textAlign: 'right', fontWeight: 600, color: row.color }}>{row.val}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.45, color: '#AEB6B0' }}>
                  A UK home-improvement retailer, sized from the outside. Green a year, blue once. Outside-in estimate.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 22px' }}>
                <a
                  href="/industries"
                  data-event="route_selected"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '44px',
                    color: '#34D399',
                    fontWeight: 600,
                    textDecoration: 'none',
                    gap: '8px',
                  }}
                >
                  Explore your industry <ArrowRightIcon />
                </a>
              </div>
            </article>

            {/* Card 2: Private equity */}
            <article
              style={{
                flex: '1 1 320px',
                minWidth: 0,
                boxSizing: 'border-box',
                padding: '28px clamp(20px, 2.2vw, 28px) 32px',
                borderRight: '1px solid #242B27',
                borderBottom: '1px solid #242B27',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                  fontWeight: 500,
                  fontSize: '25px',
                  lineHeight: 1.18,
                  letterSpacing: '-0.02em',
                }}
              >
                Private equity.{' '}
                <span style={{ color: '#8F9892' }}>Underwrite and deliver value across the deal.</span>
              </h3>
              <p style={{ margin: 0, color: '#AEB6B0' }}>
                Seven deal stages, each with its own question, its agents and the value they protect or create.
              </p>
              <div className="rfig" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ minHeight: '190px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <svg
                    viewBox="0 0 376 222"
                    role="img"
                    aria-label="Equity at exit in millions of dollars: 448 in the base plan, plus 250 from EBITDA, 71 from a higher multiple, 56 from cash and 24 from mistakes avoided, gives 850 in the scenario"
                    style={{
                      display: 'block',
                      width: '100%',
                      height: 'auto',
                      fontFamily: 'Inter, system-ui, sans-serif',
                    }}
                  >
                    <rect x="6" y="110.9" width="46" height="85.1" fill="#56605A" />
                    <text x="29" y="102.9" textAnchor="middle" fontSize="14" fontWeight="600" fill="#F3F5F1">
                      448
                    </text>
                    <text x="29" y="214" textAnchor="middle" fontSize="12" fill="#AEB6B0">
                      Base
                    </text>
                    <rect x="68" y="63.4" width="46" height="47.5" fill="#34D399" />
                    <text x="91" y="55.4" textAnchor="middle" fontSize="14" fontWeight="600" fill="#F3F5F1">
                      +250
                    </text>
                    <text x="91" y="214" textAnchor="middle" fontSize="12" fill="#AEB6B0">
                      EBITDA
                    </text>
                    <rect x="130" y="49.9" width="46" height="13.5" fill="#34D399" />
                    <text x="153" y="41.9" textAnchor="middle" fontSize="14" fontWeight="600" fill="#F3F5F1">
                      +71
                    </text>
                    <text x="153" y="214" textAnchor="middle" fontSize="12" fill="#AEB6B0">
                      Multiple
                    </text>
                    <rect x="192" y="39.2" width="46" height="10.6" fill="#67D7EE" />
                    <text x="215" y="31.2" textAnchor="middle" fontSize="14" fontWeight="600" fill="#F3F5F1">
                      +56
                    </text>
                    <text x="215" y="214" textAnchor="middle" fontSize="12" fill="#AEB6B0">
                      Cash
                    </text>
                    <rect x="254" y="34.7" width="46" height="4.6" fill="#F1E27A" />
                    <text x="277" y="26.7" textAnchor="middle" fontSize="14" fontWeight="600" fill="#F3F5F1">
                      +24
                    </text>
                    <text x="277" y="214" textAnchor="middle" fontSize="12" fill="#AEB6B0">
                      Avoided
                    </text>
                    <rect x="316" y="34.5" width="46" height="161.5" fill="#F3F5F1" />
                    <text x="339" y="26.5" textAnchor="middle" fontSize="14" fontWeight="600" fill="#F3F5F1">
                      850
                    </text>
                    <text x="339" y="214" textAnchor="middle" fontSize="12" fill="#AEB6B0">
                      Scenario
                    </text>
                  </svg>
                </div>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.45, color: '#AEB6B0' }}>
                  Equity at exit, $M, for a company with $250M revenue held five years. A modelled scenario, not a forecast.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 22px' }}>
                <a
                  href="/private-equity"
                  data-event="route_selected"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '44px',
                    color: '#34D399',
                    fontWeight: 600,
                    textDecoration: 'none',
                    gap: '8px',
                  }}
                >
                  Explore the PE playbook <ArrowRightIcon />
                </a>
              </div>
            </article>

            {/* Card 3: CFOs */}
            <article
              style={{
                flex: '1 1 320px',
                minWidth: 0,
                boxSizing: 'border-box',
                padding: '28px clamp(20px, 2.2vw, 28px) 32px',
                borderRight: '1px solid #242B27',
                borderBottom: '1px solid #242B27',
                display: 'flex',
                flexDirection: 'column',
                gap: '20px',
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                  fontWeight: 500,
                  fontSize: '25px',
                  lineHeight: 1.18,
                  letterSpacing: '-0.02em',
                }}
              >
                CFOs.{' '}
                <span style={{ color: '#8F9892' }}>See risks early and run finance with fewer hand-offs.</span>
              </h3>
              <p style={{ margin: 0, color: '#AEB6B0' }}>
                The Control Tower for the whole finance function, and the O2C Command Center for getting paid sooner.
              </p>
              <div className="rfig" style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ minHeight: '190px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                  <svg
                    viewBox="0 0 376 222"
                    role="img"
                    aria-label="Forecast falls below budget after today, with two revenue warnings before quarter end"
                    style={{
                      display: 'block',
                      width: '100%',
                      height: 'auto',
                      fontFamily: 'Inter, system-ui, sans-serif',
                    }}
                  >
                    <path d="M0 196H376" stroke="#56605A" />
                    <path d="M130 14V196" stroke="#56605A" strokeDasharray="3 5" />
                    <path d="M130 118L366 40L366 122L300 126L236 118L180 112Z" fill="#67D7EE" fillOpacity=".14" />
                    <path d="M0 170L45 156L90 138L130 118" fill="none" stroke="#F3F5F1" strokeWidth="3.5" />
                    <path d="M130 118L366 40" fill="none" stroke="#AEB6B0" strokeWidth="2" strokeDasharray="6 6" />
                    <path
                      d="M130 118L180 112L236 118L300 126L366 122"
                      fill="none"
                      stroke="#67D7EE"
                      strokeWidth="3.5"
                    />
                    <g fill="#F1E27A">
                      <circle cx="180" cy="112" r="11" />
                      <circle cx="236" cy="118" r="11" />
                    </g>
                    <g fill="#06100B" fontSize="13" fontWeight="600" textAnchor="middle">
                      <text x="180" y="116.500">1</text>
                      <text x="236" y="122.500">2</text>
                    </g>
                    <g fill="#AEB6B0" fontSize="12.500">
                      <text x="0" y="214">Actuals</text>
                      <text x="130" y="214" textAnchor="middle">Today</text>
                      <text x="376" y="214" textAnchor="end">Quarter end</text>
                      <text x="340" y="32" textAnchor="end">Budget</text>
                      <text x="366" y="144" textAnchor="end">Forecast</text>
                    </g>
                  </svg>
                </div>
                <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.45, color: '#AEB6B0' }}>
                  1 A renewal at risk. 2 Deals converting slowly. Sample data.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0 22px' }}>
                <a
                  href="/cfo-transformation"
                  data-event="route_selected"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '44px',
                    color: '#34D399',
                    fontWeight: 600,
                    textDecoration: 'none',
                    gap: '8px',
                  }}
                >
                  See the Control Tower <ArrowRightIcon />
                </a>
                <a
                  href="/o2c-command-center"
                  data-event="route_selected"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: '44px',
                    color: '#34D399',
                    fontWeight: 600,
                    textDecoration: 'none',
                    gap: '8px',
                  }}
                >
                  See O2C Command Center <ArrowRightIcon />
                </a>
              </div>
            </article>
          </div>
        </section>

        {/* The value tree */}
        <section
          id="tree"
          aria-label="The value tree"
          style={{
            borderBottom: '1px solid #242B27',
            padding: 'clamp(60px, 6.4vw, 92px) clamp(20px, 3.4vw, 40px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '44px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
            <h2
              style={{
                margin: 0,
                maxWidth: '24em',
                fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 'clamp(30px, 3.3vw, 46px)',
                lineHeight: 1.12,
                letterSpacing: '-0.028em',
                textWrap: 'balance',
              }}
            >
              AI only creates value when it moves a number you already report.
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: '38em',
                fontSize: 'clamp(18px, 1.45vw, 21px)',
                lineHeight: 1.5,
                color: '#AEB6B0',
              }}
            >
              Pick a use case below and follow it from the agent, through the thing it changes, to the line in your accounts.
            </p>
          </div>

          <figure
            style={{
              margin: 0,
              border: '1px solid #242B27',
              borderRadius: '10px',
              background: '#0F1311',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '4px 24px',
                padding: '14px 20px',
                borderBottom: '1px solid #242B27',
                fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '20px',
                color: '#AEB6B0',
              }}
            >
              <span>Fig. 1 &nbsp;The value tree</span>
              <span>Pick a use case</span>
            </div>

            {wide && (
              <div style={{ padding: '24px 0 28px', display: 'flex', justifyContent: 'center' }}>
                <div style={{ zoom }}>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '412px 284px 230px 176px',
                      columnGap: 0,
                      width: '1168px',
                      paddingBottom: '12px',
                      fontSize: '14px',
                      fontWeight: 600,
                      color: '#AEB6B0',
                    }}
                  >
                    <span>AI use case and the agent behind it</span>
                    <span>What it moves</span>
                    <span style={{ paddingLeft: '66px' }}>Line in your accounts</span>
                    <span style={{ paddingLeft: '66px', whiteSpace: 'nowrap' }}>Value</span>
                  </div>
                  <div style={{ position: 'relative', height: '522px', width: '1168px' }}>
                    <svg
                      viewBox="0 0 1168 522"
                      width="1168"
                      height="522"
                      aria-hidden="true"
                      style={{ position: 'absolute', left: 0, top: 0 }}
                    >
                      <path
                        d="M696 31H729M696 93H729M696 155H729M696 217H729M729 31V217M729 124H762M696 279H762M696 341H762M696 429H762M696 491H762M938 124H965M938 279H965M938 341H965M965 124V341M965 232.5H992M938 429H965M938 491H965M965 429V491M965 460H992"
                        fill="none"
                        stroke="#3A433D"
                        strokeWidth="1.5"
                      />
                      <path
                        className="flow"
                        d={sel.flow}
                        fill="none"
                        stroke={tone}
                        strokeWidth="3"
                        strokeDasharray="8 6"
                      />
                    </svg>

                    {LEVERS.map((item) => {
                      const on = item.k === sel.k;
                      const ink = item.cash ? '#67D7EE' : '#34D399';
                      const line = on ? ink : '#3A433D';
                      const bg = on ? (item.cash ? '#10262B' : '#0F2A20') : '#0F1311';
                      const arrowInk = on ? ink : '#8F9892';

                      return (
                        <button
                          key={item.k}
                          type="button"
                          onClick={() => setLeverKey(item.k)}
                          aria-pressed={on}
                          style={{
                            position: 'absolute',
                            left: 0,
                            top: `${item.top}px`,
                            width: '696px',
                            height: '54px',
                            boxSizing: 'border-box',
                            padding: '0 16px',
                            display: 'grid',
                            gridTemplateColumns: '356px 24px 1fr auto',
                            alignItems: 'center',
                            gap: '12px',
                            border: `1px solid ${line}`,
                            borderRadius: '8px',
                            background: bg,
                            color: '#F3F5F1',
                            font: '400 14px/1.35 Inter, system-ui, sans-serif',
                            textAlign: 'left',
                            cursor: 'pointer',
                          }}
                        >
                          <span style={{ minWidth: 0 }}>
                            <strong style={{ display: 'block', fontSize: '16px', fontWeight: 600 }}>
                              {item.title}
                            </strong>
                            <span style={{ color: '#AEB6B0', fontSize: '13px' }}>{item.agent}</span>
                          </span>
                          <ArrowRightIcon stroke={arrowInk} strokeWidth={1.8} />
                          <span style={{ fontSize: '15px', fontWeight: 500 }}>{item.whatItMoves}</span>
                          <span style={{ fontSize: '16px', fontWeight: 600, color: ink }}>{item.worth}</span>
                        </button>
                      );
                    })}

                    <div
                      style={{
                        position: 'absolute',
                        left: '762px',
                        top: '97px',
                        width: '176px',
                        height: '54px',
                        boxSizing: 'border-box',
                        padding: '0 16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        border: '1px solid #3A433D',
                        borderRadius: '8px',
                        background: '#0F1311',
                        fontSize: '13px',
                        lineHeight: 1.4,
                        color: '#AEB6B0',
                      }}
                    >
                      <strong style={{ fontSize: '16px', fontWeight: 600, color: '#F3F5F1' }}>Sales</strong>
                      £250m
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        left: '762px',
                        top: '252px',
                        width: '176px',
                        height: '54px',
                        boxSizing: 'border-box',
                        padding: '0 16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        border: '1px solid #3A433D',
                        borderRadius: '8px',
                        background: '#0F1311',
                        fontSize: '13px',
                        lineHeight: 1.4,
                        color: '#AEB6B0',
                      }}
                    >
                      <strong style={{ fontSize: '16px', fontWeight: 600, color: '#F3F5F1' }}>Operating cost</strong>
                      £75m addressable
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        left: '762px',
                        top: '314px',
                        width: '176px',
                        height: '54px',
                        boxSizing: 'border-box',
                        padding: '0 16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        border: '1px solid #3A433D',
                        borderRadius: '8px',
                        background: '#0F1311',
                        fontSize: '13px',
                        lineHeight: 1.4,
                        color: '#AEB6B0',
                      }}
                    >
                      <strong style={{ fontSize: '16px', fontWeight: 600, color: '#F3F5F1' }}>Cloud and IT</strong>
                      £12.5m
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        left: '762px',
                        top: '402px',
                        width: '176px',
                        height: '54px',
                        boxSizing: 'border-box',
                        padding: '0 16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        border: '1px solid #3A433D',
                        borderRadius: '8px',
                        background: '#0F1311',
                        fontSize: '13px',
                        lineHeight: 1.4,
                        color: '#AEB6B0',
                      }}
                    >
                      <strong style={{ fontSize: '16px', fontWeight: 600, color: '#F3F5F1' }}>Receivables</strong>
                      60 days
                    </div>
                    <div
                      style={{
                        position: 'absolute',
                        left: '762px',
                        top: '464px',
                        width: '176px',
                        height: '54px',
                        boxSizing: 'border-box',
                        padding: '0 16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        border: '1px solid #3A433D',
                        borderRadius: '8px',
                        background: '#0F1311',
                        fontSize: '13px',
                        lineHeight: 1.4,
                        color: '#AEB6B0',
                      }}
                    >
                      <strong style={{ fontSize: '16px', fontWeight: 600, color: '#F3F5F1' }}>Bank balances</strong>
                      across entities
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        left: '992px',
                        top: '166.5px',
                        width: '176px',
                        height: '132px',
                        boxSizing: 'border-box',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        borderRadius: '8px',
                        background: '#34D399',
                        color: '#06100B',
                        fontSize: '14px',
                        lineHeight: 1.4,
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>EBITDA</span>
                      <strong
                        style={{
                          fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                          fontWeight: 500,
                          fontSize: '34px',
                          lineHeight: 1.1,
                          letterSpacing: '-0.03em',
                        }}
                      >
                        £14.85m
                      </strong>
                      a year, on £37.5m today
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        left: '992px',
                        top: '402px',
                        width: '176px',
                        height: '116px',
                        boxSizing: 'border-box',
                        padding: '16px',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        borderRadius: '8px',
                        background: '#67D7EE',
                        color: '#06100B',
                        fontSize: '14px',
                        lineHeight: 1.4,
                      }}
                    >
                      <span style={{ fontWeight: 600 }}>Cash</span>
                      <strong
                        style={{
                          fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                          fontWeight: 500,
                          fontSize: '34px',
                          lineHeight: 1.1,
                          letterSpacing: '-0.03em',
                        }}
                      >
                        £7.98m
                      </strong>
                      released once
                    </div>
                  </div>
                </div>
              </div>
            )}

            {narrow && (
              <div style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {LEVERS.map((item) => {
                  const on = item.k === sel.k;
                  const ink = item.cash ? '#67D7EE' : '#34D399';
                  const line = on ? ink : '#3A433D';
                  const bg = on ? (item.cash ? '#10262B' : '#0F2A20') : '#0F1311';
                  return (
                    <button
                      key={item.k}
                      type="button"
                      onClick={() => setLeverKey(item.k)}
                      aria-pressed={on}
                      style={{
                        minHeight: '72px',
                        padding: '10px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '14px',
                        border: `1px solid ${line}`,
                        borderRadius: '8px',
                        background: bg,
                        color: '#F3F5F1',
                        font: '400 14px/1.4 Inter, system-ui, sans-serif',
                        textAlign: 'left',
                        cursor: 'pointer',
                      }}
                    >
                      <span style={{ minWidth: 0 }}>
                        <strong style={{ display: 'block', fontSize: '16px', fontWeight: 600 }}>
                          {item.whatItMoves}
                        </strong>
                        <span style={{ color: '#AEB6B0' }}>{item.title}</span>
                      </span>
                      <span style={{ flex: 'none', fontSize: '17px', fontWeight: 600, color: ink }}>
                        {item.worth}
                      </span>
                    </button>
                  );
                })}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '8px',
                    paddingTop: '8px',
                    color: '#06100B',
                  }}
                >
                  <div style={{ padding: '14px', borderRadius: '8px', background: '#34D399', fontSize: '14px' }}>
                    <strong style={{ display: 'block', fontSize: '24px', letterSpacing: '-0.02em' }}>£14.85m</strong>
                    EBITDA a year
                  </div>
                  <div style={{ padding: '14px', borderRadius: '8px', background: '#67D7EE', fontSize: '14px' }}>
                    <strong style={{ display: 'block', fontSize: '24px', letterSpacing: '-0.02em' }}>£7.98m</strong>
                    cash, once
                  </div>
                </div>
              </div>
            )}

            <div
              aria-live="polite"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))',
                marginRight: '-1px',
              }}
            >
              <div
                style={{
                  padding: '24px clamp(18px, 2vw, 24px) 28px',
                  borderTop: '1px solid #242B27',
                  borderRight: '1px solid #242B27',
                }}
              >
                <h3 style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 600, color: '#AEB6B0' }}>
                  Where the value leaks today
                </h3>
                <p style={{ margin: 0 }}>{sel.leak}</p>
              </div>
              <div
                style={{
                  padding: '24px clamp(18px, 2vw, 24px) 28px',
                  borderTop: '1px solid #242B27',
                  borderRight: '1px solid #242B27',
                }}
              >
                <h3 style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 600, color: '#34D399' }}>
                  What the agent does
                </h3>
                <ol
                  style={{
                    margin: 0,
                    padding: '0 0 0 20px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                  }}
                >
                  {sel.does.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
              <div
                style={{
                  padding: '24px clamp(18px, 2vw, 24px) 28px',
                  borderTop: '1px solid #242B27',
                  borderRight: '1px solid #242B27',
                }}
              >
                <h3 style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 600, color: '#F1E27A' }}>
                  What a person decides
                </h3>
                <p style={{ margin: 0 }}>{sel.who}</p>
              </div>
              <div
                style={{
                  padding: '24px clamp(18px, 2vw, 24px) 28px',
                  borderTop: '1px solid #242B27',
                  borderRight: '1px solid #242B27',
                }}
              >
                <h3 style={{ margin: '0 0 10px', fontSize: '15px', fontWeight: 600, color: '#AEB6B0' }}>
                  What it is worth
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                    fontWeight: 500,
                    fontSize: '38px',
                    lineHeight: 1.05,
                    letterSpacing: '-0.03em',
                    color: tone,
                  }}
                >
                  {sel.worth}
                </p>
                <p style={{ margin: '8px 0 0', fontSize: '15px', color: '#AEB6B0' }}>
                  {sel.calc}. We track it through {sel.kpi}.
                </p>
              </div>
            </div>

            <div
              style={{
                borderTop: '1px solid #242B27',
                padding: '20px clamp(18px, 2vw, 26px) 22px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: '14px 22px',
              }}
            >
              <h3 style={{ flex: '1 1 100%', margin: 0, fontSize: '15px', fontWeight: 600, color: '#AEB6B0' }}>
                What it adds once the agents are paid for
              </h3>
              <p style={{ margin: 0 }}>
                <strong
                  style={{
                    display: 'block',
                    fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                    fontWeight: 500,
                    fontSize: '30px',
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em',
                  }}
                >
                  £14.85m
                </strong>
                <span style={{ fontSize: '15px', color: '#AEB6B0' }}>EBITDA added a year</span>
              </p>
              <span
                className="op"
                aria-hidden="true"
                style={{
                  fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                  fontWeight: 500,
                  fontSize: '30px',
                  color: '#8F9892',
                }}
              >
                −
              </span>
              <p style={{ margin: 0 }}>
                <strong
                  style={{
                    display: 'block',
                    fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                    fontWeight: 500,
                    fontSize: '30px',
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em',
                  }}
                >
                  <span className="opm">− </span>£2.30m
                </strong>
                <span style={{ fontSize: '15px', color: '#AEB6B0' }}>
                  a year to run twelve agents and the platform
                </span>
              </p>
              <span
                className="op"
                aria-hidden="true"
                style={{
                  fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                  fontWeight: 500,
                  fontSize: '30px',
                  color: '#8F9892',
                }}
              >
                =
              </span>
              <p style={{ margin: 0 }}>
                <strong
                  style={{
                    display: 'block',
                    fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                    fontWeight: 500,
                    fontSize: '30px',
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em',
                    color: '#34D399',
                  }}
                >
                  <span className="opm">= </span>£12.55m
                </strong>
                <span style={{ fontSize: '15px', color: '#AEB6B0' }}>EBITDA a year, after running costs</span>
              </p>
              <p
                className="cashb"
                style={{
                  flex: '1 1 220px',
                  margin: '0 0 0 auto',
                  paddingLeft: '18px',
                  borderLeft: '2px solid #67D7EE',
                }}
              >
                <strong
                  style={{
                    display: 'block',
                    fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                    fontWeight: 500,
                    fontSize: '30px',
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em',
                    color: '#67D7EE',
                  }}
                >
                  £7.98m
                </strong>
                <span style={{ fontSize: '15px', color: '#AEB6B0' }}>cash released once, not EBITDA</span>
              </p>
            </div>

            <figcaption
              style={{
                padding: '16px 20px',
                borderTop: '1px solid #242B27',
                fontSize: '14px',
                lineHeight: 1.5,
                color: '#AEB6B0',
              }}
            >
              Illustrative. One twelve-agent scenario at a company with £250m in sales and a 15% EBITDA margin, using the planning assumptions in the AgentForge playbook. Where two agents work on the same number, the overlap is taken out. One-off set-up and change costs are not included. A focused start, such as order-to-cash alone, is a much smaller piece of work.
            </figcaption>
          </figure>
        </section>

        {/* The agentic operating model */}
        <section
          aria-label="The agentic operating model"
          style={{
            borderBottom: '1px solid #242B27',
            padding: 'clamp(60px, 6.4vw, 92px) clamp(20px, 3.4vw, 40px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '44px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
            <h2
              style={{
                margin: 0,
                maxWidth: '25em',
                fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 'clamp(30px, 3.3vw, 46px)',
                lineHeight: 1.12,
                letterSpacing: '-0.028em',
                textWrap: 'balance',
              }}
            >
              The value comes from the way people and agents work together.
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: '38em',
                fontSize: 'clamp(18px, 1.45vw, 21px)',
                lineHeight: 1.5,
                color: '#AEB6B0',
              }}
            >
              Agents do the watching, the checking and the drafting. A named person makes the call. Then the result is measured against the tree.
            </p>
          </div>

          <figure
            style={{
              margin: 0,
              border: '1px solid #242B27',
              borderRadius: '10px',
              background: '#0F1311',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '4px 24px',
                padding: '14px 20px',
                borderBottom: '1px solid #242B27',
                fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
                fontWeight: 400,
                fontSize: '14px',
                lineHeight: '20px',
                color: '#AEB6B0',
              }}
            >
              <span>Fig. 2 &nbsp;One piece of work, from signal to accounts</span>
              <span>Example</span>
            </div>

            <div
              role="group"
              aria-label="Choose a piece of work"
              style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '18px 20px' }}
            >
              {WORK_EXAMPLES.map((item) => {
                const on = item.k === workKey;
                return (
                  <button
                    key={item.k}
                    type="button"
                    onClick={() => setWorkKey(item.k)}
                    aria-pressed={on}
                    style={{
                      minHeight: '48px',
                      padding: '0 18px',
                      border: `1px solid ${on ? '#F3F5F1' : '#3A433D'}`,
                      borderRadius: '8px',
                      background: on ? '#F3F5F1' : 'transparent',
                      color: on ? '#06100B' : '#D3D9D4',
                      font: '600 16px Inter, system-ui, sans-serif',
                      cursor: 'pointer',
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {wide && (
              <div style={{ padding: 0, display: 'flex', justifyContent: 'center' }}>
                <div style={{ zoom }}>
                  <div style={{ position: 'relative', width: '1168px', height: '536px' }}>
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        width: '1168px',
                        height: '134px',
                        borderTop: '1px solid #242B27',
                        boxSizing: 'border-box',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '57px',
                        width: '112px',
                        fontSize: '14px',
                        lineHeight: '20px',
                        fontWeight: 600,
                        color: '#8F9892',
                      }}
                    >
                      Your systems
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '134px',
                        width: '1168px',
                        height: '134px',
                        borderTop: '1px solid #242B27',
                        boxSizing: 'border-box',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '191px',
                        width: '112px',
                        fontSize: '14px',
                        lineHeight: '20px',
                        fontWeight: 600,
                        color: '#34D399',
                      }}
                    >
                      Agents
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '268px',
                        width: '1168px',
                        height: '134px',
                        borderTop: '1px solid #242B27',
                        boxSizing: 'border-box',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '325px',
                        width: '112px',
                        fontSize: '14px',
                        lineHeight: '20px',
                        fontWeight: 600,
                        color: '#F1E27A',
                      }}
                    >
                      Your people
                    </div>

                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '402px',
                        width: '1168px',
                        height: '134px',
                        borderTop: '1px solid #242B27',
                        boxSizing: 'border-box',
                      }}
                    />
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '459px',
                        width: '112px',
                        fontSize: '14px',
                        lineHeight: '20px',
                        fontWeight: 600,
                        color: '#F3F5F1',
                      }}
                    >
                      Your accounts
                    </div>

                    <svg
                      viewBox="0 0 1168 536"
                      width="1168"
                      height="536"
                      aria-hidden="true"
                      style={{ position: 'absolute', left: 0, top: 0 }}
                    >
                      <path
                        className="flow"
                        d={activeWork.svgPath}
                        fill="none"
                        stroke="#AEB6B0"
                        strokeWidth="2"
                        strokeDasharray="8 6"
                      />
                    </svg>

                    {activeWork.steps.map((step) => {
                      const colors = LANE_COLORS[step.lane];
                      return (
                        <div
                          key={step.title}
                          style={{
                            position: 'absolute',
                            left: `${step.left}px`,
                            top: `${step.top}px`,
                            width: '198px',
                            height: '116px',
                            boxSizing: 'border-box',
                            padding: '10px 12px',
                            border: `1px solid ${colors.border}`,
                            borderRadius: '8px',
                            background: colors.bg,
                            fontSize: '13.5px',
                            lineHeight: 1.36,
                            color: '#D3D9D4',
                          }}
                        >
                          <strong
                            style={{
                              display: 'block',
                              paddingBottom: '3px',
                              fontSize: '14px',
                              lineHeight: 1.3,
                              fontWeight: 600,
                              color: colors.title,
                            }}
                          >
                            {step.title}
                          </strong>
                          {step.body}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {narrow && (
              <ol
                style={{
                  margin: 0,
                  padding: '18px',
                  listStyle: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                }}
              >
                {activeWork.steps.map((step) => {
                  const colors = LANE_COLORS[step.lane];
                  return (
                    <li
                      key={step.title}
                      style={{
                        padding: '14px 16px',
                        border: `1px solid ${colors.border}`,
                        borderRadius: '8px',
                        background: colors.bg,
                        fontSize: '15px',
                        lineHeight: 1.45,
                        color: '#D3D9D4',
                      }}
                    >
                      <span style={{ display: 'block', fontSize: '13px', color: '#AEB6B0' }}>{step.lane}</span>
                      <strong style={{ display: 'block', fontSize: '16px', fontWeight: 600, color: colors.title }}>
                        {step.title}
                      </strong>
                      {step.body}
                    </li>
                  );
                })}
              </ol>
            )}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: '8px 32px',
                padding: '18px 20px',
                borderTop: '1px solid #242B27',
              }}
            >
              <span style={{ color: '#AEB6B0' }}>{activeWork.todayText}</span>
              <span>
                On the value tree this is worth{' '}
                <strong style={{ fontWeight: 600, color: activeWork.worthColor }}>{activeWork.worthText}</strong>
              </span>
            </div>
          </figure>
        </section>

        {/* How we work */}
        <section
          aria-label="How we work"
          style={{
            borderBottom: '1px solid #242B27',
            padding: 'clamp(60px, 6.4vw, 92px) clamp(20px, 3.4vw, 40px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
            <h2
              style={{
                margin: 0,
                maxWidth: '21em',
                fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 'clamp(30px, 3.3vw, 46px)',
                lineHeight: 1.12,
                letterSpacing: '-0.028em',
                textWrap: 'balance',
              }}
            >
              Four phases, and a decision of yours between each.
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: '38em',
                fontSize: 'clamp(18px, 1.45vw, 21px)',
                lineHeight: 1.5,
                color: '#AEB6B0',
              }}
            >
              You fund the next phase only when the last one has earned it.
            </p>
          </div>

          <ol
            style={{
              margin: 0,
              padding: 0,
              listStyle: 'none',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
              borderLeft: '1px solid #242B27',
              borderTop: '1px solid #242B27',
            }}
          >
            {[
              {
                name: 'Identify',
                sub: 'Outside-in',
                body: 'Find where AI can move the numbers.',
                decision: 'You choose which use cases to test.',
                arcs: ['#34D399', '#2A322D', '#2A322D', '#2A322D'],
              },
              {
                name: 'Validate',
                sub: 'Inside-out',
                body: 'Prove it on your own data.',
                decision: 'You approve the business case.',
                arcs: ['#2A322D', '#67D7EE', '#2A322D', '#2A322D'],
              },
              {
                name: 'Design',
                sub: 'Rapid build',
                body: 'Put agents on the branches that held up.',
                decision: 'You sign off the design and the data access.',
                arcs: ['#2A322D', '#2A322D', '#7FB2F0', '#2A322D'],
              },
              {
                name: 'Deliver',
                sub: 'Run',
                body: 'Go live and measure it every month.',
                decision: 'You decide where the next wave goes.',
                arcs: ['#2A322D', '#2A322D', '#2A322D', '#F1E27A'],
              },
            ].map((phase) => (
              <li
                key={phase.name}
                style={{
                  boxSizing: 'border-box',
                  minWidth: 0,
                  padding: '24px clamp(18px, 2vw, 24px) 26px',
                  borderRight: '1px solid #242B27',
                  borderBottom: '1px solid #242B27',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '14px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true" style={{ flex: 'none' }}>
                    <path
                      d="M25.5 7.1A17 17 0 0 1 40.9 22.5"
                      fill="none"
                      stroke={phase.arcs[0]}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M40.9 25.5A17 17 0 0 1 25.5 40.9"
                      fill="none"
                      stroke={phase.arcs[1]}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22.5 40.9A17 17 0 0 1 7.1 25.5"
                      fill="none"
                      stroke={phase.arcs[2]}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M7.1 22.5A17 17 0 0 1 22.5 7.1"
                      fill="none"
                      stroke={phase.arcs[3]}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <p style={{ margin: 0, lineHeight: 1.3 }}>
                    <strong
                      style={{
                        display: 'block',
                        fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                        fontWeight: 500,
                        fontSize: '24px',
                        letterSpacing: '-0.02em',
                      }}
                    >
                      {phase.name}
                    </strong>
                    <span style={{ fontSize: '14px', color: '#AEB6B0' }}>{phase.sub}</span>
                  </p>
                </div>
                <p style={{ margin: 0, flex: '1 1 auto' }}>{phase.body}</p>
                <p style={{ margin: 0, display: 'flex', gap: '10px', alignItems: 'baseline', fontSize: '15px', lineHeight: 1.45 }}>
                  <DecisionDiamond />
                  <span>{phase.decision}</span>
                </p>
              </li>
            ))}
          </ol>

          <a
            href="/how-we-work"
            style={{
              alignSelf: 'flex-start',
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: '50px',
              padding: '0 22px',
              boxSizing: 'border-box',
              borderRadius: '8px',
              border: '1px solid #56605A',
              color: '#F3F5F1',
              fontSize: '16px',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            See the whole loop
          </a>
        </section>

        {/* What you can check */}
        <section
          aria-label="What you can check"
          style={{
            borderBottom: '1px solid #242B27',
            padding: 'clamp(60px, 6.4vw, 92px) clamp(20px, 3.4vw, 40px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '40px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
            <h2
              style={{
                margin: 0,
                maxWidth: '22em',
                fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                fontWeight: 500,
                fontSize: 'clamp(30px, 3.3vw, 46px)',
                lineHeight: 1.12,
                letterSpacing: '-0.028em',
                textWrap: 'balance',
              }}
            >
              What you can check before you talk to us.
            </h2>
            <p
              style={{
                margin: 0,
                maxWidth: '38em',
                fontSize: 'clamp(18px, 1.45vw, 21px)',
                lineHeight: 1.5,
                color: '#AEB6B0',
              }}
            >
              Every figure on this site is labelled. Illustrative means a modelled scenario, sample data means a demonstration, and outside-in means an estimate from public data. Measured results come from your own data, in phase two.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
              borderLeft: '1px solid #242B27',
              borderTop: '1px solid #242B27',
            }}
          >
            {[
              {
                badge: 'Outside-in estimate',
                badgeColor: '#67D7EE',
                title: 'A sample value tree',
                body: 'A UK home-improvement retailer, sized from its published accounts: the branches, the agent on each one, what we could not see from outside and where we would start.',
                href: '/sample-value-tree',
                event: 'sample_viewed',
                cta: 'See the sample',
              },
              {
                badge: 'Sample data',
                badgeColor: '#F1E27A',
                title: 'The CFO Control Tower',
                body: 'Follow one warning from the first signal to the decision: the records behind it, the options and who signs off.',
                href: '/cfo-transformation',
                event: 'demo_viewed',
                cta: 'Try the Control Tower',
              },
              {
                badge: 'Agent profiles',
                badgeColor: '#34D399',
                title: 'The agent library',
                body: 'What each agent reads, what it does, what you get from it and where a person takes over.',
                href: '/agents',
                event: 'library_viewed',
                cta: 'Open the library',
              },
            ].map((card) => (
              <article
                key={card.title}
                style={{
                  boxSizing: 'border-box',
                  minWidth: 0,
                  padding: '26px clamp(18px, 2vw, 26px) 24px',
                  borderRight: '1px solid #242B27',
                  borderBottom: '1px solid #242B27',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                <span
                  style={{
                    alignSelf: 'flex-start',
                    display: 'inline-block',
                    padding: '3px 9px',
                    border: `1px solid ${card.badgeColor}`,
                    borderRadius: '6px',
                    fontFamily: "'IBM Plex Mono', ui-monospace, monospace",
                    fontWeight: 400,
                    fontSize: '13px',
                    lineHeight: '18px',
                    color: card.badgeColor,
                  }}
                >
                  {card.badge}
                </span>
                <h3
                  style={{
                    margin: '6px 0 0',
                    fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                    fontWeight: 500,
                    fontSize: '25px',
                    lineHeight: 1.2,
                    letterSpacing: '-0.02em',
                  }}
                >
                  {card.title}
                </h3>
                <p style={{ margin: 0, flex: '1 1 auto', color: '#AEB6B0' }}>{card.body}</p>
                <a
                  href={card.href}
                  data-event={card.event}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    minHeight: '44px',
                    color: '#34D399',
                    fontWeight: 600,
                    textDecoration: 'none',
                  }}
                >
                  {card.cta} <ArrowRightIcon />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* Questions */}
        <section
          aria-label="Questions"
          style={{
            borderBottom: '1px solid #242B27',
            padding: 'clamp(60px, 6.4vw, 92px) clamp(20px, 3.4vw, 40px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '48px',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '36px 72px', alignItems: 'flex-start' }}>
            <div style={{ flex: '1 1 280px' }}>
              <h2
                style={{
                  margin: 0,
                  maxWidth: '21em',
                  fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
                  fontWeight: 500,
                  fontSize: 'clamp(30px, 3.3vw, 46px)',
                  lineHeight: 1.12,
                  letterSpacing: '-0.028em',
                  textWrap: 'balance',
                }}
              >
                What people ask us first
              </h2>
            </div>

            <div style={{ flex: '2 1 480px', minWidth: 0, borderBottom: '1px solid #242B27' }}>
              <details open style={{ borderTop: '1px solid #242B27' }}>
                <summary
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '20px',
                    minHeight: '66px',
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 600,
                    lineHeight: 1.35,
                  }}
                >
                  What do we get?
                </summary>
                <p style={{ margin: 0, padding: '0 44px 22px 0', color: '#AEB6B0' }}>
                  A value tree for the company you name: where AI could add profit and cash, sized branch by branch, with the agent and the decision behind each branch, what we could not see from outside, and the two or three places we would start.{' '}
                  <a href="/sample-value-tree">See a sample</a> before you ask.
                </p>
              </details>

              {[
                {
                  q: 'What do you need from us to start?',
                  a: 'Only the company name. The first value tree uses public and licensed company data, our peer benchmarks and industry KPIs, so nobody on your side has to pull a report.',
                },
                {
                  q: 'What happens on the call?',
                  a: 'We walk you through the tree and what sits behind each number, and you tell us what we have got wrong. If some branches look worth testing, we agree what data phase two needs. Nothing is committed until you approve it.',
                },
                {
                  q: 'Do we have to replace our ERP?',
                  a: 'No. The agents work on top of the systems you already run, and your ERP stays the master record.',
                },
                {
                  q: 'How do you stop the same saving being counted twice?',
                  a: 'Every initiative sits on one register with its lever, its period and its owner. A cloud saving that one agent finds, a second checks and a third monitors is still one saving.',
                },
                {
                  q: 'Who is accountable if an agent gets it wrong?',
                  a: 'The person who approves the work, as they are today. We agree the approval points with you in the design phase, and the log shows what the agent did and which figures it used.',
                },
                {
                  q: 'What does it cost?',
                  a: 'Each phase is scoped and approved on its own, so you only commit to the next one when the numbers support it.',
                },
              ].map((faq) => (
                <details key={faq.q} style={{ borderTop: '1px solid #242B27' }}>
                  <summary
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '20px',
                      minHeight: '66px',
                      cursor: 'pointer',
                      fontSize: '18px',
                      fontWeight: 600,
                      lineHeight: 1.35,
                    }}
                  >
                    {faq.q}
                  </summary>
                  <p style={{ margin: 0, padding: '0 44px 22px 0', color: '#AEB6B0' }}>{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Next step */}
        <section
          aria-label="Next step"
          style={{
            background: '#34D399',
            color: '#06100B',
            padding: 'clamp(64px, 7vw, 104px) clamp(20px, 3.4vw, 40px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '32px',
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: "'Inter Tight', Inter, system-ui, sans-serif",
              fontWeight: 500,
              fontSize: 'clamp(44px, 7.4vw, 104px)',
              lineHeight: 0.98,
              letterSpacing: '-0.045em',
              textWrap: 'balance',
            }}
          >
            Give us a company name
          </h2>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '24px 64px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p style={{ flex: '1 1 420px', minWidth: 0, maxWidth: '40em', margin: 0, fontSize: '20px', lineHeight: 1.45 }}>
              Yours, or one you are thinking of buying. We will come back with its value tree, the levers sized, and the agents that could move each one.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <a
                href="/get-your-value-tree"
                style={{
                  alignSelf: 'flex-start',
                  display: 'inline-flex',
                  alignItems: 'center',
                  minHeight: '60px',
                  padding: '0 30px',
                  boxSizing: 'border-box',
                  borderRadius: '8px',
                  background: '#06100B',
                  color: '#F3F5F1',
                  fontSize: '18px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Get your value tree
              </a>
              <a
                href="/contact-us"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxSizing: 'border-box',
                  minHeight: '60px',
                  padding: '0 28px',
                  border: '1px solid #06100B',
                  borderRadius: '8px',
                  color: '#06100B',
                  fontSize: '18px',
                  fontWeight: 600,
                  textDecoration: 'none',
                }}
              >
                Contact us
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
