import React from 'react';
import { Search, SlidersHorizontal, Download, X, Filter } from 'lucide-react';

export default function FilterBar({
  searchQuery,
  onSearchChange,
  searchPlaceholder = 'Search records...',
  departments = ['All Departments', 'MPCB', 'DISH', 'MIDC', 'FIRE', 'MSEDCL', 'DI'],
  selectedDepartment,
  onDepartmentChange,
  districts = ['All Districts', 'Pune', 'Chhatrapati Sambhajinagar', 'Nagpur', 'Thane', 'Nashik', 'Raigad'],
  selectedDistrict,
  onDistrictChange,
  statuses = ['All Statuses', 'Completed', 'In Review', 'Pending', 'Blocked', 'Verified'],
  selectedStatus,
  onStatusChange,
  activeFilters = [],
  onRemoveFilter,
  onClearAll,
  onExport,
  extraActions
}) {
  return (
    <div
      style={{
        backgroundColor: '#FFFFFF',
        border: '1px solid var(--color-border)',
        borderRadius: '6px',
        padding: '16px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        boxShadow: '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.03)'
      }}
    >
      {/* Top Filter Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        {/* Search Input */}
        <div style={{ position: 'relative', minWidth: '260px', flex: 1 }}>
          <Search size={15} color="#64748B" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchQuery || ''}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            style={{
              width: '100%',
              padding: '8px 12px 8px 36px',
              fontSize: '13px',
              borderRadius: '5px',
              border: '1px solid var(--color-border)',
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              outline: 'none',
              fontFamily: 'var(--font-primary)'
            }}
          />
        </div>

        {/* Dropdown Filters */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {onDepartmentChange && (
            <select
              value={selectedDepartment || 'All Departments'}
              onChange={(e) => onDepartmentChange(e.target.value)}
              className="form-select"
              style={{ width: 'auto', height: '36px', fontSize: '13px', padding: '0 28px 0 10px' }}
            >
              {departments.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          )}

          {onDistrictChange && (
            <select
              value={selectedDistrict || 'All Districts'}
              onChange={(e) => onDistrictChange(e.target.value)}
              className="form-select"
              style={{ width: 'auto', height: '36px', fontSize: '13px', padding: '0 28px 0 10px' }}
            >
              {districts.map((dist) => (
                <option key={dist} value={dist}>{dist}</option>
              ))}
            </select>
          )}

          {onStatusChange && (
            <select
              value={selectedStatus || 'All Statuses'}
              onChange={(e) => onStatusChange(e.target.value)}
              className="form-select"
              style={{ width: 'auto', height: '36px', fontSize: '13px', padding: '0 28px 0 10px' }}
            >
              {statuses.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          )}

          {onExport && (
            <button
              onClick={onExport}
              className="btn btn-secondary btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', height: '36px' }}
            >
              <Download size={14} />
              <span>Export</span>
            </button>
          )}

          {extraActions}
        </div>
      </div>

      {/* Active Filter Chips */}
      {activeFilters.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', paddingTop: '8px', borderTop: '1px solid #F1F5F9' }}>
          <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
            ACTIVE FILTERS:
          </span>
          {activeFilters.map((f, i) => (
            <span
              key={i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '3px 8px',
                borderRadius: '6px',
                backgroundColor: '#EFF6FF',
                border: '1px solid #BFDBFE',
                color: '#2563EB',
                fontSize: '12px',
                fontWeight: 500
              }}
            >
              <span>{f.label}: {f.value}</span>
              {onRemoveFilter && (
                <button
                  onClick={() => onRemoveFilter(f)}
                  style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'flex', color: '#2563EB' }}
                >
                  <X size={12} />
                </button>
              )}
            </span>
          ))}

          {onClearAll && (
            <button
              onClick={onClearAll}
              style={{ border: 'none', background: 'none', cursor: 'pointer', fontSize: '11px', color: '#64748B', textDecoration: 'underline', marginLeft: '4px' }}
            >
              Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
}
