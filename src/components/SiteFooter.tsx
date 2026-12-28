import React from 'react';

export default function SiteFooter() {
  return (
    <footer
      style={{
        background: '#090B0A',
        color: '#F3F5F1',
        fontFamily: 'Inter, system-ui, sans-serif',
        fontSize: '15px',
        lineHeight: 1.5,
        borderTop: '1px solid #242B27',
      }}
    >
      <div
        style={{
          maxWidth: '1248px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '56px clamp(20px, 3.4vw, 40px) 36px',
          display: 'flex',
          flexDirection: 'column',
          gap: '56px',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px 36px' }}>
          <nav
            aria-label="How we work"
            style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column' }}
          >
            <a
              href="/how-we-work"
              style={{ padding: '5px 0', color: '#F3F5F1', fontWeight: 600, textDecoration: 'none' }}
            >
              How we work
            </a>
            <a
              href="/how-we-work"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              The value loop
            </a>
            <a
              href="/agents"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Agent library
            </a>
            <a
              href="/sample-value-tree"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Sample value tree
            </a>
          </nav>

          <nav
            aria-label="Value cases"
            style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column' }}
          >
            <a
              href="/industries"
              style={{ padding: '5px 0', color: '#F3F5F1', fontWeight: 600, textDecoration: 'none' }}
            >
              Value cases
            </a>
            <a
              href="/industries"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Industries
            </a>
            <a
              href="/private-equity"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Private equity
            </a>
            <a
              href="/cfo-transformation"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              CFO Control Tower
            </a>
            <a
              href="/o2c-command-center"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              O2C Command Center
            </a>
          </nav>

          <nav
            aria-label="Get started"
            style={{ flex: '1 1 200px', display: 'flex', flexDirection: 'column' }}
          >
            <a
              href="/get-your-value-tree"
              style={{ padding: '5px 0', color: '#F3F5F1', fontWeight: 600, textDecoration: 'none' }}
            >
              Get started
            </a>
            <a
              href="/get-your-value-tree"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Get your value tree
            </a>
            <a
              href="/private-equity"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Get the PE playbook
            </a>
            <a
              href="/cfo-transformation"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Request a demo
            </a>
            <a
              href="/contact-us"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Contact us
            </a>
            <a
              href="https://agentforge.services/agentforgex/login"
              target="_blank"
              rel="noopener noreferrer"
              style={{ padding: '5px 0', color: '#AEB6B0', textDecoration: 'none' }}
            >
              Log in
            </a>
          </nav>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px 32px',
            paddingTop: '22px',
            borderTop: '1px solid #242B27',
            fontSize: '14px',
            color: '#AEB6B0',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              color: '#F3F5F1',
              fontSize: '17px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
            }}
          >
            <svg
              viewBox="0 0 24 24"
              width="26"
              height="26"
              fill="none"
              stroke="#34D399"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <rect x="9" y="9" width="6" height="6" />
              <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
            </svg>
            <span>
              Agent<span style={{ color: '#34D399' }}>Forge</span>
            </span>
          </span>
          <span>© 2026 AgentForge</span>
          <a href="/privacy" style={{ color: '#AEB6B0' }}>
            Privacy and cookies
          </a>
        </div>
      </div>
    </footer>
  );
}
