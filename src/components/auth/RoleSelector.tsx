import React from 'react';
import { UserRole } from '../../types/auth';

export interface RoleSelectorProps {
  value: UserRole | null;
  onChange: (role: UserRole) => void;
  error?: string;
  disabled?: boolean;
}

export const RoleSelector: React.FC<RoleSelectorProps> = ({
  value,
  onChange,
  error,
  disabled = false,
}) => {
  const errorId = 'role-error';

  return (
    <fieldset className="w-full flex flex-col gap-2">
      <legend className="block text-sm font-medium text-slate-700">
        I am logging in as <span className="text-red-500" title="Required">*</span>
      </legend>

      <div className="grid grid-cols-2 gap-3 mt-1">
        {/* Tenant Option */}
        <label
          className={`flex flex-col items-center justify-center p-3.5 border rounded-xl cursor-pointer transition-all min-h-[64px] text-center select-none ${
            value === 'tenant'
              ? 'border-blue-600 bg-blue-50/80 text-blue-900 font-semibold ring-2 ring-blue-600/20'
              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${
            error ? 'border-red-400' : ''
          }`}
        >
          <input
            type="radio"
            name="userRole"
            value="tenant"
            checked={value === 'tenant'}
            onChange={() => onChange('tenant')}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="sr-only"
          />
          <span className="text-sm font-medium">Tenant</span>
          <span className="text-xs text-slate-500 font-normal">Renting a property</span>
        </label>

        {/* Owner Option */}
        <label
          className={`flex flex-col items-center justify-center p-3.5 border rounded-xl cursor-pointer transition-all min-h-[64px] text-center select-none ${
            value === 'owner'
              ? 'border-blue-600 bg-blue-50/80 text-blue-900 font-semibold ring-2 ring-blue-600/20'
              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
          } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${
            error ? 'border-red-400' : ''
          }`}
        >
          <input
            type="radio"
            name="userRole"
            value="owner"
            checked={value === 'owner'}
            onChange={() => onChange('owner')}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={error ? errorId : undefined}
            className="sr-only"
          />
          <span className="text-sm font-medium">Property Owner</span>
          <span className="text-xs text-slate-500 font-normal">Managing listings</span>
        </label>
      </div>

      {error && (
        <p id={errorId} className="text-xs font-medium text-red-600 mt-0.5" role="alert">
          {error}
        </p>
      )}
    </fieldset>
  );
};
