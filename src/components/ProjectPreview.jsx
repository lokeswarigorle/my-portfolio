import {
  Search,
  Image,
  Package,
  ShieldCheck,
  FileDown,
  Lock,
  Sparkles,
  CheckCircle2,
  MapPin,
} from 'lucide-react';

function LostFoundPreview() {
  return (
    <div className="mockup" aria-label="Smart Lost and Found Management System UI preview">
      <div className="mockup__chrome">
        <div className="mockup__dots" aria-hidden="true">
          <span className="mockup__dot mockup__dot--r" />
          <span className="mockup__dot mockup__dot--y" />
          <span className="mockup__dot mockup__dot--g" />
        </div>
        <span className="mockup__url">lost-and-found / django-portal</span>
      </div>
      <div className="mockup__body">
        <div className="mockup__toolbar">
          <div className="mockup__search">
            <Search size={12} aria-hidden="true" />
            <span>Search lost or found items…</span>
          </div>
          <span className="mockup__action-pill">+ Report Item</span>
        </div>
        <div className="mockup__list">
          <div className="mockup__row">
            <div className="mockup__row-left">
              <div className="mockup__thumb">
                <Image size={13} aria-hidden="true" />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="mockup__row-title">ID Card &amp; Lanyard</div>
                <div className="mockup__row-sub">
                  <MapPin size={9} style={{ display: 'inline', verticalAlign: 'middle' }} /> Library Block • Image Attached
                </div>
              </div>
            </div>
            <span className="mockup__pill mockup__pill--found">Found</span>
          </div>
          <div className="mockup__row">
            <div className="mockup__row-left">
              <div className="mockup__thumb mockup__thumb--violet">
                <Image size={13} aria-hidden="true" />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="mockup__row-title">Scientific Calculator</div>
                <div className="mockup__row-sub">
                  <MapPin size={9} style={{ display: 'inline', verticalAlign: 'middle' }} /> Lab 2 • MySQL Record
                </div>
              </div>
            </div>
            <span className="mockup__pill mockup__pill--lost">Lost</span>
          </div>
          <div className="mockup__row">
            <div className="mockup__row-left">
              <div className="mockup__thumb mockup__thumb--emerald">
                <CheckCircle2 size={13} aria-hidden="true" />
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="mockup__row-title">USB Flash Drive</div>
                <div className="mockup__row-sub">
                  <MapPin size={9} style={{ display: 'inline', verticalAlign: 'middle' }} /> Seminar Hall • Verified
                </div>
              </div>
            </div>
            <span className="mockup__pill mockup__pill--info">Organized</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function BlockchainQpgPreview() {
  return (
    <div className="mockup" aria-label="Intelligent Question Paper Generator UI preview">
      <div className="mockup__chrome">
        <div className="mockup__dots" aria-hidden="true">
          <span className="mockup__dot mockup__dot--r" />
          <span className="mockup__dot mockup__dot--y" />
          <span className="mockup__dot mockup__dot--g" />
        </div>
        <span className="mockup__url">qpg-integrity / nlp + sha-256</span>
      </div>
      <div className="mockup__body">
        <div className="mockup__toolbar">
          <div className="mockup__search">
            <Sparkles size={12} aria-hidden="true" />
            <span>Bloom&apos;s Taxonomy Categorization</span>
          </div>
          <span className="mockup__action-pill">
            <FileDown size={10} style={{ display: 'inline', marginRight: 4, verticalAlign: 'middle' }} />
            PDF
          </span>
        </div>
        <div className="mockup__bloom-grid">
          <div className="mockup__bloom-chip">Remember</div>
          <div className="mockup__bloom-chip mockup__bloom-chip--active">Understand</div>
          <div className="mockup__bloom-chip">Apply</div>
          <div className="mockup__bloom-chip mockup__bloom-chip--active">Analyze</div>
          <div className="mockup__bloom-chip">Evaluate</div>
          <div className="mockup__bloom-chip">Create</div>
        </div>
        <div className="mockup__hash-box">
          <div className="mockup__hash-label">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <ShieldCheck size={12} style={{ color: '#34d399' }} aria-hidden="true" />
              SHA-256 Integrity Check
            </span>
            <span className="mockup__pill mockup__pill--found">
              <Lock size={9} style={{ display: 'inline', marginRight: 3, verticalAlign: 'middle' }} />
              Verified
            </span>
          </div>
          <div style={{ wordBreak: 'break-all', opacity: 0.9 }}>
            hash: e3b0c44298fc1c149afbf4c8…7852b855
          </div>
          <div style={{ color: '#94a3b8', fontFamily: 'var(--font-sans)', fontSize: '0.6rem' }}>
            Source: Firebase Firestore Question Bank • Export: ReportLab PDF
          </div>
        </div>
      </div>
    </div>
  );
}

function InventoryPreview() {
  return (
    <div className="mockup" aria-label="Inventory Management System UI preview">
      <div className="mockup__chrome">
        <div className="mockup__dots" aria-hidden="true">
          <span className="mockup__dot mockup__dot--r" />
          <span className="mockup__dot mockup__dot--y" />
          <span className="mockup__dot mockup__dot--g" />
        </div>
        <span className="mockup__url">inventory-app / python + mysql</span>
      </div>
      <div className="mockup__body">
        <div className="mockup__toolbar">
          <div className="mockup__search">
            <Package size={12} aria-hidden="true" />
            <span>Products &amp; Stock Records</span>
          </div>
          <span className="mockup__action-pill">CRUD Ops</span>
        </div>
        <div className="mockup__table">
          <div className="mockup__table-head">
            <span>Product Item</span>
            <span>Action</span>
            <span style={{ textAlign: 'right' }}>Status</span>
          </div>
          <div className="mockup__table-row">
            <span style={{ fontWeight: 600 }}>Wireless Keyboard</span>
            <span style={{ color: '#94a3b8', fontFamily: 'var(--font-mono)', fontSize: '0.6rem' }}>View / Edit</span>
            <span style={{ textAlign: 'right' }}>
              <span className="mockup__pill mockup__pill--found">In Stock</span>
            </span>
          </div>
          <div className="mockup__table-row">
            <span style={{ fontWeight: 600 }}>USB-C Dock</span>
            <span style={{ color: '#94a3b8', fontFamily: 'var(--font-mono)', fontSize: '0.6rem' }}>Update</span>
            <span style={{ textAlign: 'right' }}>
              <span className="mockup__pill mockup__pill--lost">Low Stock</span>
            </span>
          </div>
          <div className="mockup__table-row">
            <span style={{ fontWeight: 600 }}>Ethernet Cable</span>
            <span style={{ color: '#94a3b8', fontFamily: 'var(--font-mono)', fontSize: '0.6rem' }}>Sales Log</span>
            <span style={{ textAlign: 'right' }}>
              <span className="mockup__pill mockup__pill--violet">Tracked</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreview({ project }) {
  if (project.screenshot) {
    return (
      <img
        src={project.screenshot}
        alt={`${project.title} preview`}
        style={{ width: '100%', height: '224px', objectFit: 'cover', display: 'block' }}
        loading="lazy"
      />
    );
  }

  switch (project.previewType) {
    case 'lost-found':
      return <LostFoundPreview />;
    case 'blockchain-qpg':
      return <BlockchainQpgPreview />;
    case 'inventory':
      return <InventoryPreview />;
    default:
      return <LostFoundPreview />;
  }
}
