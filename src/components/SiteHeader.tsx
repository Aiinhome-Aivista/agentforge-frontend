import React, { useEffect, useState } from 'react';

export type NavSection = 'none' | 'work' | 'agents' | 'industries' | 'pe' | 'cfo' | 'catalogue';

interface SiteHeaderProps {
  active?: NavSection;
}

export default function SiteHeader({ active = 'none' }: SiteHeaderProps) {
  const [state, setState] = useState({ open: false, narrow: false, mid: false });

  useEffect(() => {
    const fit = () => {
      const n = window.innerWidth < 1240;
      const m = window.innerWidth >= 480;
      setState((prev) =>
        n !== prev.narrow || m !== prev.mid ? { narrow: n, mid: m, open: false } : prev
      );
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const on = (k: Exclude<NavSection, 'none'>) => (active === k ? '#34D399' : '#D3D9D4');
  const { open, narrow, mid } = state;
  const wide = !narrow;
  const menu = narrow && open;

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'rgba(20, 22, 21, 0.85)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        color: '#F3F5F1',
        fontFamily: 'Inter, system-ui, sans-serif',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <div
        style={{
          maxWidth: '1248px',
          margin: '0 auto',
          boxSizing: 'border-box',
          padding: '0 clamp(20px, 3.4vw, 40px)',
          minHeight: '68px',
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
        }}
      >
        <a
          href="/"
          aria-label="AgentForge home"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            minHeight: '44px',
            color: '#F3F5F1',
            textDecoration: 'none',
            fontSize: '19px',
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
        </a>

        {wide && (
          <>
            <nav
              aria-label="Main"
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '26px',
                fontSize: '15px',
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              <a
                href="/how-we-work"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '68px',
                  color: on('work'),
                  textDecoration: 'none',
                }}
              >
                How we work
              </a>
              <a
                href="/agents"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '68px',
                  color: on('agents'),
                  textDecoration: 'none',
                }}
              >
                Agents
              </a>
              <a
                href="/industries"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '68px',
                  color: on('industries'),
                  textDecoration: 'none',
                }}
              >
                Industries
              </a>
              <a
                href="/private-equity"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '68px',
                  color: on('pe'),
                  textDecoration: 'none',
                }}
              >
                Private equity
              </a>
              <a
                href="/cfo-transformation"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  height: '68px',
                  color: on('cfo'),
                  textDecoration: 'none',
                }}
              >
                CFO transformation
              </a>
            </nav>
            <a
              href="https://agentforge.services/agentforgex/login"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                alignItems: 'center',
                minHeight: '44px',
                color: '#AEB6B0',
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: 500,
                whiteSpace: 'nowrap',
                flexShrink: 0,
              }}
            >
              Log in
            </a>
            <div style={{ display: 'flex', gap: '8px' }}>
              <a
                href="/contact-us"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  minHeight: '44px',
                  boxSizing: 'border-box',
                  padding: '0 16px',
                  border: '1px solid #56605A',
                  borderRadius: '8px',
                  color: '#F3F5F1',
                  textDecoration: 'none',
                  fontSize: '15px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                Contact us
              </a>
              <a
                href="/get-your-value-tree"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  minHeight: '44px',
                  padding: '0 18px',
                  borderRadius: '8px',
                  background: '#34D399',
                  color: '#06100B',
                  textDecoration: 'none',
                  fontSize: '15px',
                  fontWeight: 600,
                  whiteSpace: 'nowrap',
                }}
              >
                Get your value tree
              </a>
            </div>
          </>
        )}

        {narrow && (
          <>
            <div style={{ flex: 1 }} />
            <div style={{ display: 'flex', gap: '8px' }}>
              {mid && (
                <a
                  href="/contact-us"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    minHeight: '44px',
                    boxSizing: 'border-box',
                    padding: '0 16px',
                    borderRadius: '8px',
                    background: '#34D399',
                    color: '#06100B',
                    textDecoration: 'none',
                    fontSize: '15px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Contact us
                </a>
              )}
              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, open: !prev.open }))}
                aria-expanded={open}
                style={{
                  minHeight: '44px',
                  padding: '0 18px',
                  borderRadius: '8px',
                  border: '1px solid #56605A',
                  background: 'transparent',
                  color: '#F3F5F1',
                  font: '600 15px Inter, system-ui, sans-serif',
                  cursor: 'pointer',
                }}
              >
                {open ? 'Close' : 'Menu'}
              </button>
            </div>
          </>
        )}
      </div>

      {menu && (
        <nav
          aria-label="Main"
          style={{
            display: 'flex',
            flexDirection: 'column',
            padding: '8px 20px 24px',
            fontSize: '21px',
            fontWeight: 500,
          }}
        >
          <a
            href="/how-we-work"
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: '56px',
              borderBottom: '1px solid #242B27',
              color: '#F3F5F1',
              textDecoration: 'none',
            }}
          >
            How we work
          </a>
          <a
            href="/agents"
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: '56px',
              borderBottom: '1px solid #242B27',
              color: '#F3F5F1',
              textDecoration: 'none',
            }}
          >
            Agents
          </a>
          <a
            href="/industries"
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: '56px',
              borderBottom: '1px solid #242B27',
              color: '#F3F5F1',
              textDecoration: 'none',
            }}
          >
            Industries
          </a>
          <a
            href="/private-equity"
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: '56px',
              borderBottom: '1px solid #242B27',
              color: '#F3F5F1',
              textDecoration: 'none',
            }}
          >
            Private equity
          </a>
          <a
            href="/cfo-transformation"
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: '56px',
              borderBottom: '1px solid #242B27',
              color: '#F3F5F1',
              textDecoration: 'none',
            }}
          >
            CFO transformation
          </a>
          <a
            href="https://agentforge.services/agentforgex/login"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'flex',
              alignItems: 'center',
              minHeight: '56px',
              color: '#AEB6B0',
              textDecoration: 'none',
            }}
          >
            Log in
          </a>
          <a
            href="/get-your-value-tree"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '54px',
              borderRadius: '8px',
              background: '#34D399',
              color: '#06100B',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            Get your value tree
          </a>
          <a
            href="/contact-us"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '54px',
              marginTop: '10px',
              boxSizing: 'border-box',
              border: '1px solid #56605A',
              borderRadius: '8px',
              color: '#F3F5F1',
              textDecoration: 'none',
              fontSize: '18px',
              fontWeight: 600,
            }}
          >
            Contact us
          </a>
        </nav>
      )}
    </header>
  );
}
