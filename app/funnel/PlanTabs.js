'use client';

import { useEffect, useState } from 'react';

const plans = ['Individual', 'Team and Enterprise'];
const salesPath = '/enterprise/contact';

export default function PlanTabs({ children }) {
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    function followLink() {
      if (location.hash === '#enterprise') setSelected(1);
      if (['#pricing', '#start', '#download', '#waitlist'].includes(location.hash)) setSelected(0);
    }
    followLink();
    window.addEventListener('hashchange', followLink);
    return () => window.removeEventListener('hashchange', followLink);
  }, []);

  function choose(index) {
    setSelected(index);
    // Keep a shareable fragment without re-running the funnel's scroll animation.
    history.replaceState(history.state, '', index ? '#enterprise' : '#pricing');
  }

  function onKeyDown(event) {
    let next;
    switch (event.key) {
      case 'Home': next = 0; break;
      case 'End': next = plans.length - 1; break;
      case 'ArrowLeft': next = (selected + plans.length - 1) % plans.length; break;
      case 'ArrowRight': next = (selected + 1) % plans.length; break;
      default: return;
    }
    event.preventDefault();
    choose(next);
    event.currentTarget.querySelectorAll('[role="tab"]')[next].focus({ preventScroll: true });
  }

  return <div className="plans">
    <div className="plan-tabs" role="tablist" aria-label="Membership type" onKeyDown={onKeyDown}>
      {plans.map((label, index) => <button
        key={label} id={`plan-tab-${index}`} type="button" role="tab"
        aria-selected={selected === index} aria-controls={`plan-panel-${index}`}
        tabIndex={selected === index ? 0 : -1} onClick={() => choose(index)}
      >{label}</button>)}
    </div>

    {/* Keep both mounted so a trip to Enterprise preserves the chosen billing interval. */}
    <div role="tabpanel" id="plan-panel-0" aria-labelledby="plan-tab-0" hidden={selected !== 0}>
      <p className="plan-notice">
        <span>Enterprise is coming soon.</span>
        <a href={salesPath}>Contact sales <span aria-hidden="true">↗</span></a>
      </p>
      {children}
    </div>

    <div role="tabpanel" id="plan-panel-1" aria-labelledby="plan-tab-1" hidden={selected !== 1}>
      <article className="offer-panel enterprise-plan">
        <div className="enterprise-art"><img src="/enterprise-skyline.svg" alt="" width="560" height="400" /></div>
        <div className="offer-purchase">
          <div className="enterprise-label">
            <img src="/funnel-v3/assets/merger.svg" alt="" width="18" height="23" /> MERGER
            <span>Coming soon</span>
          </div>
          <h3>Enterprise</h3>
          <p>For teams that work together on deals, from the first conversation to closing.</p>
          <h4>Custom pricing</h4>
          <p>Talk to sales about your team size, the way you share deals, and who needs access.</p>
          <a className="offer-cta" href={salesPath}>Contact sales <span aria-hidden="true">↗</span></a>
        </div>
      </article>
    </div>
  </div>;
}
