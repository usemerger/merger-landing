import { describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { load } from 'cheerio';
import FunnelHome from '../app/funnel/FunnelHome';
import PrivacyPage from '../app/privacy/page';
import SupportPage from '../app/support/page';

vi.mock('next/navigation', () => ({ usePathname: () => '/', useRouter: () => ({}) }));

const home = load(renderToStaticMarkup(<FunnelHome/>));
const privacy = load(renderToStaticMarkup(<PrivacyPage/>));
const support = load(renderToStaticMarkup(<SupportPage/>));
const mail = privacy('section[aria-labelledby="merger-mail"]');
const controls = privacy('section[aria-labelledby="mail-controls"]');
const help = support('section[aria-labelledby="gmail-disconnect"]');

describe('Gmail disclosure before sign-in', () => {
  it('labels private features outside the public integrations without moving pricing', () => {
    const note = home('#integrations #gmail-windows');
    expect(note).toHaveLength(1);
    expect(home('.integration-set').text()).not.toContain('Gmail');
    expect(note.text()).toContain('private testing');
    expect(note.text()).toContain('review and confirm every send');
    expect(note.text()).toContain('developing automatic deal suggestions');
    expect(note.find('a').map((_, el) => home(el).attr('href')).get())
      .toEqual(['/privacy#merger-mail', '/support#gmail-disconnect']);
    expect(home('a[href="/privacy"]').length).toBeGreaterThan(0);
    expect(home('#integrations + #start #pricing')).toHaveLength(1);
  });

  it('describes Gmail access separately from sign-in, earlier builds and Calendar', () => {
    expect(mail.find('code').text()).toBe('gmail.modify');
    expect(mail.text()).toContain('does not request Google Contacts');
    for (const page of [home, privacy, support]) {
      expect(page('main').text()).not.toMatch(/gmail\.readonly|40 recent inbox messages|contacts\.readonly/);
    }
    for (const id of ['merger-mail', 'mail-controls', 'google-calendar']) {
      expect(privacy('#' + id)).toHaveLength(1);
      expect(privacy('a[href="#' + id + '"]').length).toBeGreaterThan(0);
    }
  });

  it('explains the local cache, user actions, planned screening and third parties', () => {
    for (const term of ['Windows secure storage', 'syncs them with Gmail', 'never sends automatically',
      'Trash', 'Discarding a synced Gmail draft', 'Planned automatic deal detection',
      'one Gmail mailbox per Merger account', 'inbox labels, headers', 'message previews on that PC',
      'Claude', 'external images', 'Limited Use']) {
      expect(mail.text()).toContain(term);
    }
    expect(controls.text()).toContain('no fixed expiry');
    expect(controls.text()).toContain('revoke access separately');
    expect(controls.text()).toContain('planned Gmail update');
  });

  it('keeps local removal, revocation and account deletion reachable', () => {
    expect(controls.find('a[href="/support#gmail-disconnect"]')).toHaveLength(1);
    expect(help.text()).toContain('Disconnect');
    expect(help.text()).toContain('Remove access');
    expect(help.find('a[href="https://myaccount.google.com/connections"]')).toHaveLength(1);
    expect(help.find('a[href="/privacy#merger-mail"]')).toHaveLength(1);
    expect(help.find('a[href="#data-deletion"]')).toHaveLength(1);
    expect(support('#data-deletion')).toHaveLength(1);
    expect(support('a[href="/privacy#deletion-and-retention"]')).toHaveLength(1);
  });
});
