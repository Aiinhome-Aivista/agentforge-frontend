import React, { useEffect, useRef, useState } from 'react';

interface DcPageMeta {
  slug: string;
  file: string;
  title: string;
}

interface DcSiteData {
  pages: DcPageMeta[];
  images: Record<string, string>;
  files: Record<string, string>;
}

interface DcSubpageProps {
  file: string;
  initialCompany?: string;
}

export default function DcSubpage({ file, initialCompany }: DcSubpageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | null = null;

    import('../data/dcPages.json')
      .then((mod) => {
        if (cancelled || !containerRef.current) return;
        const data = (mod.default ?? mod) as DcSiteData;
        const FILES = data.files;
        const IMG = data.images;
        const PAGES = data.pages;
        const cache: Record<string, { x: Element; css: string; C: new (p: Record<string, unknown>) => any }> = {};

        function get(scope: Record<string, unknown>, path: string): any {
          const p = path.trim();
          if (p === 'true') return true;
          if (p === 'false') return false;
          if (/^-?[\d.]+$/.test(p)) return +p;
          return p.split('.').reduce<any>((o, k) => (o == null ? undefined : o[k]), scope);
        }

        function Base(this: any, p?: Record<string, unknown>) {
          this.props = p || {};
        }
        Base.prototype.setState = function (p: any, cb?: () => void) {
          const n = typeof p === 'function' ? p(this.state) : p;
          this.state = Object.assign({}, this.state, n);
          if (this.__draw) this.__draw();
          if (cb) cb();
        };
        Base.prototype.forceUpdate = function () {
          if (this.__draw) this.__draw();
        };

        function parse(targetFile: string) {
          if (cache[targetFile]) return cache[targetFile];
          const d = new DOMParser().parseFromString(FILES[targetFile], 'text/html');
          const x = d.querySelector('x-dc')!;
          const h = x.querySelector('helmet');
          const css = h
            ? Array.prototype.map
              .call(h.querySelectorAll('style'), (s: HTMLStyleElement) => s.textContent || '')
              .join('\n')
            : '';
          if (h) h.remove();
          const scriptEl = d.querySelector('script[data-dc-script]');
          const C = new Function(
            'DCLogic',
            (scriptEl ? scriptEl.textContent : 'class Component extends DCLogic { renderVals() { return {}; } }') +
            '\nreturn Component;'
          )(Base);
          return (cache[targetFile] = { x, css, C });
        }

        const ONE = /^\{\{([^}]+)\}\}$/;
        const ANY = /\{\{([^}]+)\}\}/g;

        function listen(e: any, type: string) {
          e.addEventListener(type, (ev: Event) => {
            if (e.__on && e.__on[type]) e.__on[type](ev);
          });
        }

        function link(v: string) {
          for (let i = 0; i < PAGES.length; i++) {
            if (v === PAGES[i].file) return PAGES[i].slug ? '/' + PAGES[i].slug : '/';
          }
          return v;
        }

        function build(node: Node, scope: Record<string, unknown>, out: Node) {
          Array.prototype.forEach.call(node.childNodes, (c: ChildNode) => {
            if (c.nodeType === 3) {
              out.appendChild(
                document.createTextNode(
                  (c.nodeValue || '').replace(ANY, (_m, p) => {
                    const v = get(scope, p);
                    return v == null ? '' : String(v);
                  })
                )
              );
              return;
            }
            if (c.nodeType !== 1) return;
            const el = c as Element;
            const tag = el.localName;
            if (tag === 'sc-if') {
              const cond = el.getAttribute('value')?.match(ONE)?.[1];
              if (cond && get(scope, cond)) build(el, scope, out);
              return;
            }
            if (tag === 'sc-for') {
              const as = el.getAttribute('as') || 'item';
              const listExpr = el.getAttribute('list')?.match(ONE)?.[1];
              const list = (listExpr ? get(scope, listExpr) : []) || [];
              list.forEach((it: unknown, i: number) => {
                const s = Object.assign({}, scope);
                s[as] = it;
                s.$index = i;
                build(el, s, out);
              });
              return;
            }
            if (tag === 'dc-import') {
              const props: Record<string, unknown> = {};
              Array.prototype.forEach.call(el.attributes, (a: Attr) => {
                const m = a.value.match(ONE);
                const key = a.name.replace(/-(\w)/g, (_q, x) => x.toUpperCase());
                props[key] = m ? get(scope, m[1]) : a.value;
              });
              const host: any = document.createElement('div');
              host.style.display = 'contents';
              host.__part = { file: el.getAttribute('name') + '.dc.html', props };
              out.appendChild(host);
              return;
            }

            const ns = el.namespaceURI || 'http://www.w3.org/1999/xhtml';
            const e: any = document.createElementNS(ns, ns.indexOf('svg') > 0 ? el.tagName : tag);
            Array.prototype.forEach.call(el.attributes, (a: Attr) => {
              const w = a.value.match(ONE);
              const on = a.name.match(/^on(\w+)$/);
              let v: any;
              if (on) {
                if (on[1] === 'change' && el.hasAttribute('oninput')) return;
                (e.__on = e.__on || {})[on[1]] = w ? get(scope, w[1]) : undefined;
                return;
              }
              if (w) {
                v = get(scope, w[1]);
                if (v === false || v == null) return;
                if (v === true) v = '';
              } else {
                v = a.value.replace(ANY, (_m, p) => {
                  const val = get(scope, p);
                  return val == null ? '' : String(val);
                });
              }
              if (a.name === 'src' && IMG[v]) v = IMG[v];
              if (a.name === 'href') v = link(v);
              e.setAttribute(a.name, v);
            });
            if (e.__on) Object.keys(e.__on).forEach((t) => listen(e, t));
            build(el, scope, e);
            out.appendChild(e);
          });
        }

        function same(a: any, b: any) {
          if (a.nodeType !== b.nodeType) return false;
          if (a.nodeType === 3) return true;
          if (a.nodeName !== b.nodeName || (a.id || '') !== (b.id || '')) return false;
          if (!!a.__part !== !!b.__part || (a.__part && a.__part.file !== b.__part.file)) return false;
          return Object.keys(a.__on || {}).join() === Object.keys(b.__on || {}).join();
        }

        function patch(a: any, b: any) {
          if (a.nodeType === 3) {
            if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue;
            return;
          }
          if (a.__part) {
            if (JSON.stringify(a.__part.props) !== JSON.stringify(b.__part.props)) {
              a.__part.props = b.__part.props;
              if (a.__inst) {
                a.__inst.props = b.__part.props;
                a.__inst.__draw();
              }
            }
            return;
          }
          a.__on = b.__on;
          Array.prototype.slice.call(a.attributes).forEach((t: Attr) => {
            if (!b.hasAttribute(t.name)) a.removeAttribute(t.name);
          });
          Array.prototype.forEach.call(b.attributes, (t: Attr) => {
            if (a.getAttribute(t.name) !== t.value) a.setAttribute(t.name, t.value);
          });
          if (a.localName === 'input' && b.hasAttribute('value') && a.value !== b.getAttribute('value')) {
            a.value = b.getAttribute('value');
          }
          children(a, b);
        }

        function children(a: any, b: any) {
          const old = Array.prototype.slice.call(a.childNodes);
          const neu = Array.prototype.slice.call(b.childNodes);
          neu.forEach((n: any, i: number) => {
            const o = old[i];
            if (!o) {
              a.appendChild(n);
              start(n);
            } else if (same(o, n)) {
              patch(o, n);
            } else {
              stop(o);
              a.replaceChild(n, o);
              start(n);
            }
          });
          old.slice(neu.length).forEach((o: any) => {
            stop(o);
            a.removeChild(o);
          });
        }

        function parts(n: any): any[] {
          const l: any[] = [];
          if (n.nodeType !== 1) return l;
          if (n.__part) l.push(n);
          Array.prototype.forEach.call(n.querySelectorAll('div'), (d: any) => {
            if (d.__part) l.push(d);
          });
          return l;
        }

        function start(n: any) {
          parts(n).forEach((h) => {
            if (!h.__inst) mount(h.__part.file, h.__part.props, h);
          });
        }

        function stop(n: any) {
          parts(n).forEach(end);
        }

        function end(h: any) {
          if (!h.__inst) return;
          if (h.__inst.componentWillUnmount) h.__inst.componentWillUnmount();
          h.__inst.__draw = null;
          if (h.__css) h.__css.remove();
          h.__inst = null;
        }

        function mount(targetFile: string, props: Record<string, unknown>, host: any) {
          const p = parse(targetFile);
          const inst = new p.C(props);
          inst.props = props;
          inst.state = inst.state || {};
          host.__css = document.createElement('style');
          host.__css.textContent = p.css;
          document.head.appendChild(host.__css);
          host.__inst = inst;
          inst.__draw = function () {
            const t = document.createElement('div');
            build(p.x, inst.renderVals(), t);
            children(host, t);
          };
          inst.__draw();
          if (inst.componentDidMount) inst.componentDidMount();
          return inst;
        }

        const host: any = document.createElement('div');
        containerRef.current.innerHTML = '';
        containerRef.current.appendChild(host);
        const inst = mount(file, {}, host);
        if (initialCompany && file === 'Value-Tree.dc.html') {
          inst.setState({ company: initialCompany });
        }

        const pageMeta = PAGES.find((p) => p.file === file);
        if (pageMeta) document.title = pageMeta.title;

        cleanup = () => {
          stop(host);
          end(host);
          host.remove();
        };
      })
      .catch((err) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load page');
      });

    return () => {
      cancelled = true;
      if (cleanup) cleanup();
    };
  }, [file, initialCompany]);

  if (error) {
    return (
      <div style={{ padding: '64px 24px', textAlign: 'center', color: '#F3F5F1', background: '#090B0A' }}>
        <p>{error}</p>
      </div>
    );
  }

  return <div ref={containerRef} />;
}
