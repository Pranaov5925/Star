import React from 'react';
import { ShieldCheck, CheckCircle2, Building, UserCheck, FileCheck, ExternalLink, Lock } from 'lucide-react';
import { MOCK_VERIFIED_VAULT } from '../../data/mockData';

const ICON_MAP = {
  ShieldCheck,
  CheckCircle2,
  Building,
  UserCheck,
  FileCheck
};

export default function VerifiedDataVaultTable({ data = MOCK_VERIFIED_VAULT }) {
  return (
    <div
      style={{
        backgroundColor: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-card)',
        padding: '20px',
        boxShadow: 'var(--shadow-sm)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              padding: '8px',
              borderRadius: '10px',
              backgroundColor: 'var(--color-success-light)',
              border: '1px solid var(--color-success-mid)',
              color: 'var(--color-success)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Lock size={18} />
          </div>
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: 'var(--color-text-primary)', margin: 0 }}>
              Reusable Verified Data Vault
            </h3>
            <p style={{ fontSize: '11px', color: 'var(--color-text-secondary)', margin: '2px 0 0' }}>
              Verified Industrial Credentials with Digital Provenance & Source Hashes
            </p>
          </div>
        </div>

        <span
          style={{
            fontSize: '11px',
            fontWeight: 700,
            color: 'var(--color-success)',
            backgroundColor: 'var(--color-success-light)',
            border: '1px solid var(--color-success-mid)',
            padding: '4px 12px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <ShieldCheck size={14} />
          Zero Data Re-Entry Active
        </span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="enterprise-table" style={{ width: '100%', fontSize: '12px', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-tertiary)', fontSize: '10px', textTransform: 'uppercase' }}>
              <th style={{ padding: '10px 12px', textCenter: 'left' }}>Credential Attribute</th>
              <th style={{ padding: '10px 12px', textCenter: 'left' }}>Verified Value</th>
              <th style={{ padding: '10px 12px', textCenter: 'left' }}>Provenance Source</th>
              <th style={{ padding: '10px 12px', textCenter: 'left' }}>Verification Date</th>
              <th style={{ padding: '10px 12px', textAlign: 'right' }}>Trust Seal</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => {
              const IconComponent = ICON_MAP[row.icon] || ShieldCheck;
              return (
                <tr key={row.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '12px', fontWeight: 600, color: 'var(--color-text-primary)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <IconComponent size={16} color="var(--color-success)" style={{ flexShrink: 0 }} />
                    {row.attribute}
                  </td>
                  <td style={{ padding: '12px', fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)', fontSize: '12px' }}>
                    {row.value}
                  </td>
                  <td style={{ padding: '12px', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {row.source}
                    <ExternalLink size={12} color="var(--color-text-tertiary)" />
                  </td>
                  <td style={{ padding: '12px', color: 'var(--color-text-secondary)' }}>{row.verifiedDate}</td>
                  <td style={{ padding: '12px', textAlign: 'right' }}>
                    <span style={{ fontSize: '10px', fontWeight: 700, backgroundColor: 'var(--color-success-light)', color: 'var(--color-success)', border: '1px solid var(--color-success-mid)', padding: '2px 8px', borderRadius: '12px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <CheckCircle2 size={12} />
                      {row.trustScore}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyBetween: 'space-between', fontSize: '11px', color: 'var(--color-text-secondary)' }}>
        <span>Verified once by statutory department &rarr; Reused across all 31 Maharashtra approvals automatically.</span>
        <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>100% Tamper-Proof Cryptographic Hash</span>
      </div>
    </div>
  );
}
