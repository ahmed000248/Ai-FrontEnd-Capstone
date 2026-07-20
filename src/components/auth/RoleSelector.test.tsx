import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { RoleSelector } from './RoleSelector';

describe('RoleSelector', () => {
  it('renders fieldset and legend correctly', () => {
    render(<RoleSelector value={null} onChange={() => {}} />);

    expect(screen.getByRole('group', { name: /i am logging in as/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/tenant/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/property owner/i)).toBeInTheDocument();
  });

  it('allows selection via click', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(<RoleSelector value={null} onChange={handleChange} />);

    const tenantRadio = screen.getByLabelText(/tenant/i);
    await user.click(tenantRadio);

    expect(handleChange).toHaveBeenCalledWith('tenant');
  });

  it('supports keyboard navigation between role radios', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();

    render(<RoleSelector value="tenant" onChange={handleChange} />);

    const tenantRadio = screen.getByLabelText(/tenant/i);
    tenantRadio.focus();
    expect(tenantRadio).toHaveFocus();

    await user.keyboard('{ArrowRight}');
    expect(handleChange).toHaveBeenCalledWith('owner');
  });

  it('displays error message and sets aria-invalid', () => {
    render(<RoleSelector value={null} onChange={() => {}} error="Role is required" />);

    expect(screen.getByRole('alert')).toHaveTextContent('Role is required');
    const tenantRadio = screen.getByLabelText(/tenant/i);
    expect(tenantRadio).toHaveAttribute('aria-invalid', 'true');
  });
});
