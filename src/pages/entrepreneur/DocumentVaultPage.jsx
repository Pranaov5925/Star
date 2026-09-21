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
  Check,
  Share2,
  Info
} from 'lucide-react';
import AppShell from '../../components/layout/AppShell';
import PageContainer from '../../components/layout/PageContainer';
import PageHeader from '../../components/layout/PageHeader';
import StatusChip from '../../components/ui/StatusChip';
import { useProject } from '../../context/ProjectContext';
import DocumentPreValidationModal from '../../components/ui/DocumentPreValidationModal';
import VerifiedDataVaultTable from '../../components/ui/VerifiedDataVaultTable';
import StatutoryCertificateModal from '../../components/ui/StatutoryCertificateModal';

const DOC_CATEGORIES = [
  { id: 'all', label: 'All Documents', count: 18 },
  { id: 'identity', label: 'Identity & Legal', count: 4 },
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
  const { activeProject, selectedOrg } = useProject();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedDoc, setSelectedDoc] = useState(VAULT_DOCUMENTS[1]); // Default to ZLD doc
  const [searchQuery, setSearchQuery] = useState('');
  const [scanning, setScanning] = useState(false);
  const [feedbackToast, setFeedbackToast] = useState(null);
  const [isPreValidationOpen, setIsPreValidationOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const showToast = (msg) => {
    setFeedbackToast(msg);
    setTimeout(() => setFeedbackToast(null), 3000);
  };

  const handleUploadSim = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      showToast('AI OCR successfully parsed document and extracted 6 parameters!');
    }, 1800);
  };

  const filteredDocs = VAULT_DOCUMENTS.filter((doc) => {
    const matchesCat = activeCategory === 'all' || doc.category === activeCategory;
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <AppShell breadcrumbs={['Project Command', activeProject?.name || 'Document Vault']} portal="entrepreneur" {...props}>
      <PageContainer>
        {/* FEEDBACK TOAST */}
        {feedbackToast && (
          <div
            style={{
              position: 'fixed',
              top: '80px',
              right: '24px',
              backgroundColor: '#0F172A',
              color: '#FFFFFF',
              padding: '12px 20px',
              borderRadius: '8px',
              boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
              zIndex: 9999,
              fontSize: '13px',
              fontWeight: 500,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}
          >
            <CheckCircle2 size={16} color="#16A34A" />
            <span>{feedbackToast}</span>
          </div>
        )}

        {/* HEADER */}
        <PageHeader
          badge={`${selectedOrg?.name?.toUpperCase() || 'DOCUMENT VAULT'} • ${activeProject?.name?.toUpperCase() || 'PROJECT DOSSIER'}`}
          title="Single-Window Document Vault"
          description={`Unified statutory repository for ${activeProject?.name || 'GreenChem Manufacturing Plant'} (${activeProject?.location || 'Nagpur MIDC'}). Upload engineering drawings, land titles, and environmental assessments once with cross-departmental sharing.`}
          primaryAction={{
            label: 'Run AI Pre-Validation Inspection',
            icon: Sparkles,
            onClick: () => setIsPreValidationOpen(true)
          }}
          secondaryActions={[
            {
              label: 'Upload New Dossier',
              icon: UploadCloud,
              onClick: handleUploadSim
            }
          ]}
        />

        {/* STATUTORY SUMMARY STRIP */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>TOTAL DOSSIERS</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#0F172A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>
              {activeProject?.documentsCount || 18} Files
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', marginTop: 2 }}>Shared with 6 Departments</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>PRE-SCRUTINY VERIFIED</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)', marginTop: 4 }}>15 Verified</div>
            <div style={{ fontSize: '11px', color: '#16A34A', marginTop: 2 }}>Avg. 98.4% OCR Confidence</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>UNDER SCRUTINY</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#D97706', fontFamily: 'var(--font-mono)', marginTop: 4 }}>2 In Review</div>
            <div style={{ fontSize: '11px', color: '#D97706', marginTop: 2 }}>DISH & MSEDCL Technical Desk</div>
          </div>
          <div style={{ backgroundColor: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px' }}>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>ACTION REQUIRED</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#EA580C', fontFamily: 'var(--font-mono)', marginTop: 4 }}>1 Query Pending</div>
            <div style={{ fontSize: '11px', color: '#EA580C', marginTop: 2 }}>RO Mass Balance Clarification</div>
          </div>
        </div>

        {/* STREAMLINED UPLOAD DROPZONE */}
        <div
          onClick={handleUploadSim}
          style={{
            backgroundColor: '#FFFFFF',
            border: '2px dashed #D97706',
            borderRadius: '14px',
            padding: '24px 20px',
            textAlign: 'center',
            cursor: 'pointer',
            boxShadow: '0 1px 4px rgba(217, 119, 6, 0.06)',
            marginBottom: '20px',
            position: 'relative',
            overflow: 'hidden',
            transition: 'border-color 150ms ease'
          }}
        >
          {scanning && <div className="scanning-laser" />}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 10,
                backgroundColor: '#FFFBEB',
                color: '#D97706',
                border: '1px solid #FDE68A',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}
            >
              <UploadCloud size={24} />
            </div>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>
                {scanning ? 'Running Automated AI Pre-Scrutiny Extraction...' : 'Upload Engineering Drawings or Statutory Proofs'}
              </div>
              <div style={{ fontSize: '12px', color: '#64748B', marginTop: 2 }}>
                Auto-extracts Survey Numbers, Effluent Parameters, and Feeder SLDs. Supports PDF, DWG, DXF up to 50MB.
              </div>
            </div>
            <button className="btn btn-secondary btn-sm" style={{ pointerEvents: 'none', marginLeft: 'auto' }}>
              Browse Files
            </button>
          </div>
        </div>

        {/* VERIFIED DATA VAULT WITH PROVENANCE SEALS */}
        <div style={{ marginBottom: '24px' }}>
          <VerifiedDataVaultTable />
        </div>

        {/* AI PRE-VALIDATION MODAL */}
        <DocumentPreValidationModal
          isOpen={isPreValidationOpen}
          onClose={() => setIsPreValidationOpen(false)}
        />

        {/* WORKSPACE: LEFT LIST & RIGHT DETAIL INSPECTOR */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))',
            gap: '24px',
            alignItems: 'start',
            minWidth: 0
          }}
        >
          {/* LEFT: CATEGORIES & DOCUMENT LIST */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              borderRadius: '16px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              minWidth: 0
            }}
          >
            {/* Search & Filter Row */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative', flex: 1, minWidth: '180px' }}>
                <Search
                  size={14}
                  color="#94A3B8"
                  style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  placeholder="Search dossiers by name or ID..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px 8px 32px',
                    borderRadius: '8px',
                    border: '1px solid #CBD5E1',
                    fontSize: '12px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
            </div>

            {/* Category Filter Pills */}
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {DOC_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  style={{
                    padding: '5px 10px',
                    borderRadius: '6px',
                    border: activeCategory === cat.id ? '1px solid #2563EB' : '1px solid #E2E8F0',
                    backgroundColor: activeCategory === cat.id ? '#2563EB' : '#F8FAFC',
                    color: activeCategory === cat.id ? '#FFFFFF' : '#475569',
                    fontSize: '11px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 150ms ease'
                  }}
                >
                  {cat.label} ({cat.count})
                </button>
              ))}
            </div>

            {/* Document List Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {filteredDocs.map((doc) => {
                const isSelected = selectedDoc?.id === doc.id;
                const isVerified = doc.status === 'verified';

                return (
                  <div
                    key={doc.id}
                    onClick={() => setSelectedDoc(doc)}
                    style={{
                      padding: '14px 16px',
                      borderRadius: '10px',
                      border: isSelected ? '2px solid #D97706' : '1px solid #E7E5E4',
                      backgroundColor: isSelected ? '#FFFBEB' : '#FFFFFF',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      boxShadow: isSelected ? '0 2px 8px rgba(217, 119, 6, 0.12)' : 'none',
                      transition: 'all 150ms ease'
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: '#D97706', fontFamily: 'var(--font-mono)' }}>
                          {doc.id}
                        </span>
                        <StatusChip status={doc.status} size="sm" />
                      </div>
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: '#0F172A',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {doc.name}
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', marginTop: '2px' }}>
                        Shared with: {doc.deptShared}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          color: isVerified ? '#16A34A' : '#D97706',
                          fontFamily: 'var(--font-mono)'
                        }}
                      >
                        {doc.confidence} OCR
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

          {/* RIGHT: STRUCTURED INSPECTOR PANEL */}
          {selectedDoc && (
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E2E8F0',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                minWidth: 0,
                position: 'sticky',
                top: '84px',
                boxShadow: '0 1px 3px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', fontFamily: 'var(--font-mono)' }}>
                    {selectedDoc.id} • {selectedDoc.fileSize}
                  </span>
                  <StatusChip status={selectedDoc.status} size="sm" />
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 600, color: '#0F172A', margin: 0 }}>
                  {selectedDoc.name}
                </h3>
              </div>

              {/* Confidence Score Pill */}
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: '8px',
                  backgroundColor: '#F0FDF4',
                  border: '1px solid #BBF7D0',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CheckCircle2 size={16} color="#16A34A" />
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#166534' }}>
                    Automated Pre-Scrutiny Accuracy
                  </span>
                </div>
                <span style={{ fontSize: '13px', fontWeight: 700, color: '#16A34A', fontFamily: 'var(--font-mono)' }}>
                  {selectedDoc.confidence}
                </span>
              </div>

              {/* 4-STAGE STATUTORY VERIFICATION PIPELINE */}
              <div
                style={{
                  padding: '14px',
                  borderRadius: '10px',
                  backgroundColor: '#F8FAFC',
                  border: '1px solid #E2E8F0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#64748B',
                    fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>4-STAGE VERIFICATION PIPELINE</span>
                  <span style={{ color: selectedDoc.status === 'verified' ? '#16A34A' : '#2563EB', fontWeight: 700 }}>
                    {selectedDoc.status === 'verified' ? 'Stage 4 of 4 Complete' : 'Stage 3 of 4: In Scrutiny'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', position: 'relative' }}>
                  {/* Stage 1 */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        backgroundColor: '#DCFCE7',
                        border: '2px solid #16A34A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1
                      }}
                    >
                      <Check size={12} color="#16A34A" strokeWidth={3} />
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>
                        1. Ingestion & Cryptographic Hash
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
                        SHA-256 Checksum: a4f8e2...c9d1 (Tamper-evident)
                      </div>
                    </div>
                  </div>

                  {/* Stage 2 */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        backgroundColor: '#DCFCE7',
                        border: '2px solid #16A34A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1
                      }}
                    >
                      <Check size={12} color="#16A34A" strokeWidth={3} />
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>
                        2. AI OCR Pre-Scrutiny
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>
                        Parsed 4 attributes with {selectedDoc.confidence} confidence
                      </div>
                    </div>
                  </div>

                  {/* Stage 3 */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        backgroundColor: selectedDoc.status === 'verified' ? '#DCFCE7' : '#FEF3C7',
                        border: selectedDoc.status === 'verified' ? '2px solid #16A34A' : '2px solid #D97706',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1
                      }}
                    >
                      {selectedDoc.status === 'verified' ? (
                        <Check size={12} color="#16A34A" strokeWidth={3} />
                      ) : (
                        <Clock size={12} color="#D97706" />
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>
                        3. Inter-Departmental Scrutiny Desk
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>
                        Routed to {selectedDoc.deptShared}
                      </div>
                    </div>
                  </div>

                  {/* Stage 4 */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        backgroundColor: selectedDoc.status === 'verified' ? '#DCFCE7' : '#F1F5F9',
                        border: selectedDoc.status === 'verified' ? '2px solid #16A34A' : '2px solid #CBD5E1',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        marginTop: 1
                      }}
                    >
                      {selectedDoc.status === 'verified' ? (
                        <ShieldCheck size={12} color="#16A34A" />
                      ) : (
                        <span style={{ fontSize: '10px', color: '#94A3B8', fontWeight: 700 }}>4</span>
                      )}
                    </div>
                    <div>
                      <div style={{ fontSize: '12px', fontWeight: 600, color: '#0F172A' }}>
                        4. Digital Sovereign Stamp Issued
                      </div>
                      <div style={{ fontSize: '11px', color: '#64748B' }}>
                        {selectedDoc.status === 'verified'
                          ? 'Certified Sovereign e-Seal (Sec 65B Indian Evidence Act)'
                          : 'Awaiting desk officer biometric sign-off'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Extracted Fields */}
              <div>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    color: '#64748B',
                    fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase',
                    marginBottom: 8
                  }}
                >
                  EXTRACTED STATUTORY ATTRIBUTES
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

              {/* Departmental Sync Matrix */}
              <div style={{ padding: '12px', borderRadius: '8px', backgroundColor: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: '#475569', fontFamily: 'var(--font-mono)' }}>
                  <Share2 size={13} />
                  <span>CROSS-DEPARTMENT ACCREDITATION</span>
                </div>
                <p style={{ fontSize: '12px', color: '#64748B', margin: '4px 0 0 0', lineHeight: 1.4 }}>
                  Verified once; shared across <strong>{selectedDoc.deptShared}</strong> with cryptographic digital signatures.
                </p>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                {selectedDoc.status === 'verified' && (
                  <button
                    onClick={() => setSelectedCertificate({
                      serviceName: selectedDoc.name,
                      department: selectedDoc.deptShared?.includes('MPCB')
                        ? 'Maharashtra Pollution Control Board (MPCB)'
                        : 'Directorate of Industrial Safety & Health (DISH)',
                      deptMarathi: 'महाराष्ट्र शासन - अधिकृत मंजुरी आदेश',
                      applicationId: selectedDoc.id,
                      ackNo: `UDYAMSETU-VAULT-${selectedDoc.id}`,
                      status: 'Approved',
                      approvedDate: selectedDoc.uploadedDate || '18 Sep 2026',
                      signedBy: 'Competent Authority, Maharashtra Single Window Secretariat',
                      conditions: [
                        'Strict adherence to statutory standards under Government of Maharashtra Industrial Policy 2019.',
                        'Zero liquid discharge protocols shall be maintained in accordance with MPCB/CPCB guidelines.',
                        'Digital sanction verified with 2048-bit sovereign DSC and valid under Section 65B of Indian Evidence Act.'
                      ],
                      validity: '5 Years from Date of Issue',
                      actRef: 'Maharashtra Single Window Clearance Act & RTS Act 2015'
                    })}
                    className="btn"
                    style={{
                      backgroundColor: '#D97706',
                      color: '#FFFFFF',
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      fontSize: '12px',
                      fontWeight: 600,
                      padding: '10px 14px',
                      borderRadius: '8px',
                      boxShadow: '0 2px 8px rgba(217, 119, 6, 0.3)',
                      cursor: 'pointer'
                    }}
                  >
                    <FileCheck size={14} color="#FFFFFF" />
                    <span>View QR-Verified Sanction Certificate</span>
                  </button>
                )}
                <button
                  onClick={() => showToast(`Downloaded verified dossier: ${selectedDoc.id}`)}
                  className="btn btn-secondary"
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontSize: '12px'
                  }}
                >
                  <Download size={14} />
                  <span>Download Verified PDF</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {selectedCertificate && (
          <StatutoryCertificateModal
            clearance={selectedCertificate}
            onClose={() => setSelectedCertificate(null)}
          />
        )}
      </PageContainer>
    </AppShell>
  );
}
