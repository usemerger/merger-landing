import { afterEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import InquiryForm from '../app/enterprise/contact/InquiryForm';
import PlanTabs from '../app/funnel/PlanTabs';
import Purchase from '../app/funnel/Purchase';
import { STANDARD_ANNUAL_OFFER, STANDARD_OFFER } from '../app/lib/billingOffer';

afterEach(() => {
  history.replaceState(null, '', '/');
  localStorage.clear();
  vi.unstubAllGlobals();
});

describe('Funnel membership selection', () => {
  it('exposes sales before switching and preserves the interval, referral and active focus', async () => {
    const user = userEvent.setup();
    history.replaceState(null, '', '/?ref=demo_ref#pricing');
    render(<PlanTabs><Purchase /></PlanTabs>);
    const [individual, enterprise] = screen.getAllByRole('tab');
    expect(individual).toHaveAttribute('aria-selected', 'true');
    expect(enterprise).toHaveAttribute('tabindex', '-1');
    expect(screen.getByText('Enterprise is coming soon.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Contact sales' })).toHaveAttribute('href', '/enterprise/contact');
    expect(screen.getByText(STANDARD_OFFER.billingNotice)).toBeVisible();
    const annual = screen.getByRole('radio', { name: /Annual membership/ });
    await user.click(annual);
    await user.click(individual);
    await user.keyboard('{ArrowRight}');
    expect(enterprise).toHaveFocus();
    expect(location.hash).toBe('#enterprise');
    expect(screen.getByRole('tabpanel')).toHaveAccessibleName('Team and Enterprise');
    expect(screen.queryByRole('radio')).toBeNull();
    expect(screen.getByText('Custom pricing')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Contact sales' })).toHaveAttribute('href', '/enterprise/contact');
    await user.keyboard('{ArrowRight}');
    expect(individual).toHaveFocus();
    expect(annual).toBeChecked();
    expect(screen.getByText(STANDARD_ANNUAL_OFFER.billingNotice)).toBeVisible();
    expect(screen.getByRole('link', { name: 'Make Merger yours' })).toHaveAttribute('href', '/signup?ref=demo_ref');
    expect(location.search).toBe('?ref=demo_ref');
    await user.keyboard('{ArrowLeft}{Home}{End}');
    expect(enterprise).toHaveFocus();
    await user.keyboard('{Home}');
    expect(individual).toHaveFocus();
  });

  it('accepts a direct Enterprise link with no checkout in the active panel', () => {
    history.replaceState(null, '', '/#enterprise');
    render(<PlanTabs><Purchase /></PlanTabs>);
    expect(screen.getByRole('tab', { name: 'Team and Enterprise' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.queryByRole('link', { name: 'Make Merger yours' })).toBeNull();
    expect(screen.getByText('Coming soon')).toBeVisible();
  });
});

const response = (body, status = 200) => new Response(JSON.stringify(body), { status });
const fill = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });
const submit = () => fireEvent.submit(screen.getByRole('form'));
function ready() {
  fill('Name', ' Example Person ');
  fill('Work email', 'demo@example.com');
  fill('Company', 'Example');
  fill('Team size', '11-50');
}

describe('Enterprise contact', () => {
  it('validates visible fields and focuses the first error without submitting', () => {
    const fetch = vi.fn();
    vi.stubGlobal('fetch', fetch);
    render(<InquiryForm />);
    fill('Name', '  ');
    fill('Work email', 'bad');
    submit();
    expect(screen.getByLabelText('Name')).toHaveFocus();
    expect(screen.getByLabelText('Work email')).toHaveAccessibleDescription('Enter a valid work email address.');
    expect(screen.getByLabelText('Company')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-invalid', 'true');
    fill('Name', 'Example');
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'false');
    expect(screen.getByLabelText('Name')).toHaveFocus();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('guards pending submissions and requires an affirmative receipt, then reuses the request ID on retry', async () => {
    let resolve;
    const fetch = vi.fn().mockReturnValueOnce(new Promise(r => { resolve = r; }))
      .mockResolvedValueOnce(response({ accepted: true }));
    vi.stubGlobal('fetch', fetch);
    render(<InquiryForm />);
    ready();
    submit();
    submit();
    expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('Sending inquiry…');
    expect(fetch).toHaveBeenCalledTimes(1);
    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe('/api/enterprise/inquiries');
    expect(options.method).toBe('POST');
    expect(JSON.parse(options.body)).toMatchObject({
      name: 'Example Person', email: 'demo@example.com', company: 'Example', teamSize: '11-50',
      website: '', needs: '', requestId: expect.stringMatching(/^[0-9a-f-]{36}$/),
    });
    resolve(response({ ok: true }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/couldn’t confirm/);
    expect(screen.queryByText('Inquiry sent')).toBeNull();
    expect(screen.getByLabelText('Company')).toHaveValue('Example');
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByText('Inquiry sent')).toHaveFocus();
    expect(fetch.mock.calls[1][1].body).toBe(options.body);
  });

  it('honors server field errors and throttling, and identifies test acceptance explicitly', async () => {
    const fetch = vi.fn()
      .mockResolvedValueOnce(response({ error: 'invalid_inquiry', field: 'email' }, 422))
      .mockResolvedValueOnce(response({ error: 'rate_limited' }, 429))
      .mockResolvedValueOnce(response({ accepted: true }));
    vi.stubGlobal('fetch', fetch);
    render(<InquiryForm preview />);
    ready();
    submit();
    await waitFor(() => expect(screen.getByLabelText('Work email')).toHaveFocus());
    fill('Work email', 'other@example.com');
    submit();
    expect(await screen.findByRole('alert')).toHaveTextContent(/Too many attempts/);
    expect(JSON.parse(fetch.mock.calls[0][1].body).requestId).not.toBe(JSON.parse(fetch.mock.calls[1][1].body).requestId);
    submit();
    expect(await screen.findByText('Test inquiry accepted')).toBeVisible();
    expect(screen.queryByText('Inquiry sent')).toBeNull();
  });

  it('retains a draft after a network failure', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')));
    render(<InquiryForm />);
    ready();
    fill(/What does your team need/, 'Shared deal access');
    submit();
    expect(await screen.findByRole('alert')).toBeVisible();
    expect(screen.getByLabelText(/What does your team need/)).toHaveValue('Shared deal access');
    expect(screen.getByRole('button')).toBeEnabled();
  });
});
