// src/pages/AdminDashboard.jsx
import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'
import RegistrationsManager from './admin/RegistrationsManager'
import UnitsManager from './admin/UnitsManager'
import GuestApprovals from './admin/GuestApprovals'
import WorkPermitsManager from './admin/WorkPermitsManager'
import AnnouncementsManager from './admin/AnnouncementsManager'
import MaintenanceManager from './admin/MaintenanceManager'
import BillingManager from './admin/BillingManager'
import FeatureTeaser from '../components/FeatureTeaser'

// ---------------------------------------------------------------
// FEATURE SWITCHES — set to true to unlock a module for the admin.
// ---------------------------------------------------------------
const FEATURES = {
  billing: false,
  announcements: false,
  maintenance: false,
}

const TABS = [
  { key: 'registrations', label: 'Registrations' },
  { key: 'units', label: 'Units' },
  { key: 'guests', label: 'Guest Approvals' },
  { key: 'permits', label: 'Work Permits' },
  { key: 'announcements', label: 'Announcements', feature: 'announcements' },
  { key: 'maintenance', label: 'Maintenance', feature: 'maintenance' },
  { key: 'billing', label: 'Billing', feature: 'billing' },
]

const TEASERS = {
  billing: {
    title: 'Billing & Statements',
    tagline: 'HOA dues, electric and water bills — organized per unit, with one-click PDF upload.',
    bullets: [
      'Bulk upload bill PDFs named Unit##_Electric / Water / HOA — each lands on the right unit automatically',
      'Owners see their Statement of Account and can open the PDF anytime',
      'Mark paid / overdue, with a live "good standing" status in the Units spreadsheet',
      'Managers can be granted billing view access by the owner',
    ],
    sampleHeaders: ['Unit', 'Bill', 'Period', 'Amount', 'Status'],
    sampleRows: [
      ['1204', 'HOA', 'Dec 2026', '₱4,850', 'Paid'],
      ['1204', 'Electric', 'Dec 2026', '₱3,120', 'Unpaid'],
      ['0815', 'Water', 'Dec 2026', '₱640', 'Overdue'],
      ['2201', 'HOA', 'Dec 2026', '₱5,200', 'Paid'],
    ],
  },
  announcements: {
    title: 'Announcements',
    tagline: 'Post building notices once — every owner sees them on their dashboard.',
    bullets: [
      'Pin important notices (water interruptions, policy updates, meetings)',
      'Shown on every owner’s dashboard automatically',
      'Keeps a searchable history of everything posted',
      'Future add-on: email / SMS alerts to owners',
    ],
    sampleHeaders: ['Title', 'Posted', 'Pinned'],
    sampleRows: [
      ['Water interruption – Tower 2', 'Dec 12', 'Yes'],
      ['General assembly notice', 'Dec 5', 'Yes'],
      ['Holiday lobby hours', 'Dec 1', 'No'],
    ],
  },
  maintenance: {
    title: 'Maintenance Schedule',
    tagline: 'Plan and publish building maintenance so owners and guests are never surprised.',
    bullets: [
      'Schedule elevator, pool, pest-control and other works by area, date and time',
      'Upcoming works appear on every owner’s dashboard',
      'Past works kept as a record for the building',
      'Future add-on: owner repair-request tickets with status tracking',
    ],
    sampleHeaders: ['Work', 'Area', 'Date'],
    sampleRows: [
      ['Elevator servicing', 'Tower 1', 'Dec 18'],
      ['Pool cleaning', 'Amenity deck', 'Dec 20'],
      ['Pest control', 'All towers', 'Dec 28'],
    ],
  },
}

export default function AdminDashboard({ profile }) {
  const [tab, setTab] = useState('registrations')
  const [counts, setCounts] = useState({ registrations: 0, guests: 0, permits: 0 })

  async function loadCounts() {
    const [{ count: profilesPending }, { count: claimsPending }, { count: guestsPending }, { count: permitsPending }] =
      await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'owner').eq('approval_status', 'pending'),
        supabase.from('unit_claims').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('guests').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
        supabase.from('work_permits').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      ])
    setCounts({
      registrations: (profilesPending || 0) + (claimsPending || 0),
      guests: guestsPending || 0,
      permits: permitsPending || 0,
    })
  }

  useEffect(() => {
    loadCounts()
    const interval = setInterval(loadCounts, 20000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    loadCounts()
  }, [tab])

  function renderFeature(key, liveNode) {
    return FEATURES[key] ? liveNode : <FeatureTeaser {...TEASERS[key]} />
  }

  return (
    <div>
      <div className="view-header">
        <div className="eyebrow">Admin</div>
        <h1>Building Management</h1>
        <div className="subtext">Registrations, units, guest approvals, and work permits — with more modules ready to unlock</div>
      </div>

      <div className="subtabs">
        {TABS.map((t) => {
          const locked = t.feature && !FEATURES[t.feature]
          return (
            <button key={t.key} className={tab === t.key ? 'active' : ''} onClick={() => setTab(t.key)}>
              {locked && <span style={{ marginRight: 5 }}>🔒</span>}
              {t.label}
              {counts[t.key] > 0 && <span className="tab-badge">{counts[t.key]}</span>}
            </button>
          )
        })}
      </div>

      {tab === 'registrations' && <RegistrationsManager />}
      {tab === 'units' && <UnitsManager />}
      {tab === 'guests' && <GuestApprovals profile={profile} />}
      {tab === 'permits' && <WorkPermitsManager profile={profile} />}
      {tab === 'announcements' && renderFeature('announcements', <AnnouncementsManager profile={profile} />)}
      {tab === 'maintenance' && renderFeature('maintenance', <MaintenanceManager profile={profile} />)}
      {tab === 'billing' && renderFeature('billing', <BillingManager />)}
    </div>
  )
}
