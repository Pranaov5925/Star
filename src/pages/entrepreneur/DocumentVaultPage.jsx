import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Vault,
  UploadCloud,
  FileCheck,
  Sparkles,
  ShieldCheck,
  Search,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Eye,
  Download,
  RefreshCw,
  FileText,
  Layers,
  ArrowRight,
  Check
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import RightContextDrawer from '../../components/ui/RightContextDrawer';

const DOC_CATEGORIES = [
  { id: 'all', label: 'All Documents', count: 18 },
  { id: 'identity', label: 'Identity & Entity', count: 4 },
  { id: 'land', label: 'Land & Site (MIDC)', count: 3 },
  { id: 'env', label: 'Pollution (MPCB)', count: 4 },
  { id: 'factory', label: 'Factory Plans (DISH)', count: 3 },
  { id: 'fire', label: 'Fire Safety (MFES)', count: 2 },
  { id: 'utilities', label: 'Power & Water', count: 2 }
];

const VAULT_DOCUMENTS = [
  {
    id: 'DOC-LND-001',
    name: '7/12 Land Title Extract & Demarcation Plan',
    category: 'land',
    deptShared: 'MIDC, MPCB, DISH, Revenue',
    uploadedDate: '24 Jul 2026',
    status: 'verified',
    confidence: '99.8%',
    fileSize: '4.2 MB PDF',
    extractedFields: {
      'Survey / Gat No': 'Plot C-14, Butibori Phase II',
      'Total Land Area': '12.50 Hectares (30.88 Acres)',
      'Owner / Lessee': 'GreenChem Industries Pvt Ltd',
      'Zoning Status': 'Industrial Zone A-1 (Approved)'
    }
  },
  {
    id: 'DOC-ENV-004',
    name: 'Zero Liquid Discharge (ZLD) Mass Balance Flow Sheet',
    category: 'env',
    deptShared: 'MPCB, MIDC Water',
    uploadedDate: '14 Aug 2026',
    status: 'review',
    confidence: '94.2%',
    fileSize: '8.6 MB PDF',
    extractedFields: {
      'Total Effluent Generation': '120 KLD',
      'RO Permeate Recovery': '105 KLD (87.5%)',
      'MEE Condensate Recovery': '15 KLD (12.5%)',
      'Solid Salt Residue': '1.8 Tons/Day'
    }
  },
  {
    id: 'DOC-PLN-002',
    name: 'Architectural Factory Layout & Cross Sections',
    category: 'factory',
    deptShared: 'DISH, Fire Services',
    uploadedDate: '18 Aug 2026',
    status: 'verified',
    confidence: '98.6%',
    fileSize: '14.8 MB DWG/PDF',
    extractedFields: {
      'Built-Up Area': '18,500 sq. meters',
      'Clear Height': '11.5 meters',
      'Emergency Exit Width': '2.4 meters (Fire-rated)',
      'Ventilation Ratio': '18.4% of floor area'
    }
  },
  {
    id: 'DOC-FIR-001',
    name: 'Hydrant Ring Main & Static Water Tank Calculation',
    category: 'fire',
    deptShared: 'Fire Services (MFES)',
    uploadedDate: '02 Aug 2026',
    status: 'verified',
    confidence: '99.5%',
    fileSize: '3.1 MB PDF',
    extractedFields: {
      'Static Fire Tank Capacity': '350,000 Liters Underground',
      'Hydrant Pump Flow Rate': '2,850 LPM @ 7.0 Bar',
      'Sprinkler Network Coverage': '100% Production Floor'
    }
  },
  {
    id: 'DOC-PWR-001',
    name: '33kV Substation Single Line Diagram (SLD)',
    category: 'utilities',
    deptShared: 'MSEDCL, Electrical Inspector',
    uploadedDate: '20 Aug 2026',
    status: 'review',
    confidence: '96.8%',
    fileSize: '2.4 MB PDF',
    extractedFields: {
      'Connected Load Demand': '5,000 kVA (33kV Feeder)',
      'Transformer Rating': '2x 3.15 MVA 33/0.433kV',
      'Captive Solar Rooftop': '500 kWp Synchronization'
    }
  }
];

export default function DocumentVaultPage(props) {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedDoc, setSelectedDoc] = useState(VAULT_DOCUMENTS[1]); // Default to ZLD doc
  const [searchQuery, setSearchQuery] = useState('');
  const [scanning, setScanning] = useState(false);

  const handleUploadSim = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      alert('Document scanned & verified with 99.4% confidence! Auto-populated to MPCB & DISH dossiers.');
    }, 1800);
  };

  const filteredDocs = VAULT_DOCUMENTS.filter((d) => {
    const matchesCat = activeCategory === 'all' ? true : d.category === activeCategory;
    const matchesSearch = d.name.toLowerCase().includes(searchQuery.toLowerCase()) || d.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <AppShell breadcrumbs={['Dashboard', 'Document Vault']} portal="entrepreneur" {...props}>
      <PageContainer>
        
                {/* STREAMLINED HEADER */}
        <PageHeader
          badge="TAMPER-PROOF DOCUMENT REPOSITORY"
          title="Single-Window Document Vault"
          description="Upload your land, architectural and environmental dossiers once. Documents are verified by automated pre-scrutiny and shared across all state departments."
          primaryAction={{
            label: 'Upload New Document',
            icon: UploadCloud,
            onClick: handleUploadSim
          }}
        />

        {/* DRAG AND DROP ANIMATED UPLOAD ZONE */}
        <div
          onClick={handleUploadSim}
          style={{
            backgroundColor: '#FFFFFF',
            border: '2px dashed #2563EB',
            borderRadius: '16px',
            padding: '36px 24px',
            textAlign: 'center',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(37, 99, 235, 0.05)',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          {scanning && <div className="scanning-laser" />}
          <div style={{ maxWidth: '520px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: 52, height: 52, borderRadius: 12, backgroundColor: '#EFF6FF', color: '#2563EB', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UploadCloud size={28} />
            </div>
            <h3 style={{ fontSize: '18px', fontWeight: 600, color: '#0F172A' }}>
              {scanning ? 'Running AI Laser OCR Pre-Scrutiny...' : 'Drag and Drop Engineering PDFs or Drawings Here'}
            </h3>
            <p style={{ fontSize: '13px', color: '#64748B', lineHeight: 1.5 }}>
              The platform automatically extracts Survey Numbers, ZLD capacities, and Power SLDs, verifying them against Maharashtra GIS databases before officer submission.
            </p>
            <span style={{ fontSize: '11px', color: '#2563EB', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
              Supports PDF, DWG, DXF, TIFF up to 50MB
            </span>
          </div>
        </div>

        {/* TWO-COLUMN WORKSPACE: LEFT CATEGORIES & TABLE, RIGHT VALIDATION PANEL */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 380px), 1fr))', gap: '24px', alignItems: 'start', minWidth: 0 }}>
          
          {/* LEFT: DOCUMENTS LIST */}
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0, overflow: 'hidden' }}>
            
            {/* Category Filter Pills */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', paddingBottom: '4px' }}>
              {DOC_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: activeCategory === cat.id ? '#2563EB' : '#F1F5F9',
                    color: activeCategory === cat.id ? '#FFFFFF' : '#475569',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {cat.label} ({cat.count})
                </button>
              ))}
            </div>

            {/* Document List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {filteredDocs.map((doc) => {
                const isSelected = selectedDoc?.id === doc.id;
                return (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    style={{
                      padding: '14px 16px',
                      borderRadius: '10px',
                      border: isSelected ? '2px solid #2563EB' : '1px solid #E2E8F0',
                      backgroundColor: isSelected ? '#F8FAFC' : '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                        <span style={{ fontSize: '10px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                          {doc.id}
                        </span>
                        <StatusChip status={doc.status} size="sm" />
                      </div>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {doc.name}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                        Shared with: {doc.deptShared}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: '11px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>
                        {doc.confidence} AI Score
                      </div>
                      <div style={{ fontSize: '10px', color: '#94A3B8', marginTop: '2px' }}>
                        {doc.fileSize}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: LIVE AI VALIDATION & EXTRACTION PANEL */}
          {selectedDoc && (
            <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0, overflow: 'hidden' }}>
              <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                    {selectedDoc.id}
                  </span>
                  <StatusChip status={selectedDoc.status} size="sm" />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A' }}>
                  {selectedDoc.name}
                </h3>
              </div>

              {/* Confidence Score Pill */}
              <div style={{ padding: '12px 14px', borderRadius: '8px', backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#16A34A" />
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#166534' }}>
                    AI OCR Extraction Precision
                  </span>
                </div>
                <span style={{ fontSize: '14px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>
                  {selectedDoc.confidence}
                </span>
              </div>

              {/* Extracted Entity Fields */}
              <div>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#64748B', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', marginBottom: 8 }}>
                  VERIFIED STATUTORY ENTITIES
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {Object.entries(selectedDoc.extractedFields).map(([key, val]) => (
                    <div
                      key={key}
                      style={{
                        padding: '10px 12px',
                        borderRadius: '6px',
                        backgroundColor: '#F8FAFC',
                        border: '1px solid #E2E8F0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '2px'
                      }}
                    >
                      <span style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>{key}</span>
                      <span style={{ fontSize: '13px', fontWeight: 600, color: '#0F172A' }}>{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => alert('Document downloaded.')}
                className="btn btn-secondary"
                style={{ width: '100%', marginTop: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
              >
                <Download size={14} />
                <span>Download Verified PDF</span>
              </button>
            </div>
          )}

        </div>

      </PageContainer>
    </AppShell>
  );
}
