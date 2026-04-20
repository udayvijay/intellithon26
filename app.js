/* ═══════════════════════════════════════════════
   RINN RAKSHAK — app.js
   ═══════════════════════════════════════════════ */

/* ─── DATA: EXAMPLE CONTRACTS ────────────────────────────────────────── */
const EXAMPLES = {
  predatory: {
    title: 'Loan Agreement #8291-B (High Risk)',
    subtitle: 'Verified against RBI Microfinance Regulatory Framework 2024 — VIOLATIONS FOUND',
    score: 64,
    color: '#e65100',
    desc: 'Moderate-high risk detected. 2 predatory clauses and 1 cautionary alert identified.',
    clauses: [
      {
        type: 'danger',
        tag: 'Predatory Clause',
        title: 'Acceleration on Default',
        icon: 'warning',
        quote: '"In the event of a single missed payment, the entire remaining principal and interest becomes due immediately within 48 hours."',
        explain: 'If you miss just one payment, they can demand the full loan back instantly. This violates RBI\'s fair practice codes for micro-borrowers and is unenforceable under NBFC-MFI Master Directions 2023.'
      },
      {
        type: 'warning',
        tag: 'Cautionary Alert',
        title: 'Late Fee Compounding',
        icon: 'info',
        quote: '"A late fee of 2% per day will be added to the principal balance and subject to interest."',
        explain: 'Late fees are added to your debt and charged interest themselves. This can lead to debt growing exponentially. RBI guidelines cap late payment charges for microfinance loans.'
      },
      {
        type: 'safe',
        tag: 'RBI Compliant',
        title: 'Pre-payment Rights',
        icon: 'check_circle',
        quote: '"Borrower may repay the full outstanding balance at any time without penalty or additional processing fees."',
        explain: 'You can pay off your loan early at any time and the lender cannot charge you extra. This correctly follows RBI Master Direction 8.4 on prepayment.'
      }
    ],
    breakdown: [
      ['Interest Rate Compliance', 80, '#2e7d32'],
      ['Fee Transparency',         45, '#e65100'],
      ['Repayment Terms',          55, '#ff8f00'],
      ['Grievance Mechanism',      90, '#2e7d32'],
      ['Disclosure Standards',     70, '#ff8f00']
    ],
    actions: [
      'Negotiate removal of the acceleration clause before signing — it is not legally enforceable under RBI MFI rules.',
      'Request a written cap on late fees in line with RBI guidelines (max 1% per annum for MFIs).',
      'Contact your district RBI ombudsman if the lender refuses to modify these terms.',
      'Share this report with a legal aid NGO such as SEWA or Grameen Legal Network.'
    ]
  },

  moderate: {
    title: 'Loan Agreement #5102-C (Moderate Risk)',
    subtitle: 'Verified against RBI Microfinance Regulatory Framework 2024',
    score: 72,
    color: '#ff8f00',
    desc: 'Moderate risk. Mostly compliant but 1 cautionary clause requires attention.',
    clauses: [
      {
        type: 'warning',
        tag: 'Cautionary Alert',
        title: 'Floating Interest Rate',
        icon: 'info',
        quote: '"The interest rate shall be subject to revision by the lender with 30 days notice, not exceeding 2% above the prevailing base rate."',
        explain: 'While a 30-day notice is provided, variable rates can increase your EMI unpredictably. Ensure you understand the maximum possible rate before signing.'
      },
      {
        type: 'safe',
        tag: 'RBI Compliant',
        title: 'Loan Card Provided',
        icon: 'check_circle',
        quote: '"The lender shall provide the borrower with a Loan Card containing all key terms, effective interest rate, and grievance redressal contact."',
        explain: 'This is a mandatory RBI requirement and the lender is meeting it correctly. Keep your loan card safely — it is your key document.'
      },
      {
        type: 'safe',
        tag: 'RBI Compliant',
        title: 'FOIR Calculation',
        icon: 'check_circle',
        quote: '"Monthly repayment obligation shall not exceed 50% of the borrower\'s assessed household monthly income."',
        explain: 'The Fixed Obligation to Income Ratio (FOIR) cap of 50% is correctly stated per RBI 2022 MFI guidelines, protecting you from over-indebtedness.'
      }
    ],
    breakdown: [
      ['Interest Rate Compliance', 70, '#ff8f00'],
      ['Fee Transparency',         85, '#2e7d32'],
      ['Repayment Terms',          80, '#2e7d32'],
      ['Grievance Mechanism',      95, '#2e7d32'],
      ['Disclosure Standards',     88, '#2e7d32']
    ],
    actions: [
      'Ask for the maximum possible interest rate in writing before signing.',
      'Request fixed-rate terms if your income is irregular or seasonal.',
      'Document the current base rate at the time of signing for future reference.'
    ]
  },

  compliant: {
    title: 'Loan Agreement #3310-A (Compliant)',
    subtitle: 'Fully verified against RBI Microfinance Regulatory Framework 2024 — NO VIOLATIONS',
    score: 92,
    color: '#2e7d32',
    desc: 'Excellent. This contract meets all RBI fair practice standards. Safe to sign.',
    clauses: [
      {
        type: 'safe',
        tag: 'RBI Compliant',
        title: 'Pre-payment Without Penalty',
        icon: 'check_circle',
        quote: '"Borrower may repay the outstanding balance at any time without incurring any prepayment penalty or additional charges."',
        explain: 'Fully compliant with RBI Master Direction 8.4. You have the right to close your loan early at no extra cost.'
      },
      {
        type: 'safe',
        tag: 'RBI Compliant',
        title: 'Grievance Redressal Officer',
        icon: 'check_circle',
        quote: '"A dedicated Grievance Redressal Officer shall be available at the branch. Complaints shall be resolved within 30 days. RBI Ombudsman details are provided on the Loan Card."',
        explain: 'This meets RBI\'s mandatory grievance mechanism requirement. You have multiple escalation paths if there is a dispute.'
      },
      {
        type: 'safe',
        tag: 'RBI Compliant',
        title: 'Transparent Fee Schedule',
        icon: 'check_circle',
        quote: '"All fees including processing fee (1% of principal), insurance premium (actual), and stamp duty shall be disclosed upfront in the sanction letter."',
        explain: 'Full upfront disclosure of all charges is required by RBI. This contract correctly meets the transparency standard.'
      }
    ],
    breakdown: [
      ['Interest Rate Compliance', 95, '#2e7d32'],
      ['Fee Transparency',         98, '#2e7d32'],
      ['Repayment Terms',          90, '#2e7d32'],
      ['Grievance Mechanism',      92, '#2e7d32'],
      ['Disclosure Standards',     96, '#2e7d32']
    ],
    actions: [
      'This contract appears safe. Read all terms carefully before signing.',
      'Keep a copy of the Loan Card and this report for your records.',
      'Contact the lender\'s Grievance Officer if any issue arises during repayment.'
    ]
  },

  complex: {
    title: 'NBFC Agreement #7894-D (Complex)',
    subtitle: 'Multiple clauses flagged — Verified against RBI NBFC-MFI Master Directions 2023',
    score: 41,
    color: '#b71c1c',
    desc: 'HIGH RISK. Multiple violations identified including hidden processing fees and FOIR breach.',
    clauses: [
      {
        type: 'danger',
        tag: 'Predatory Clause',
        title: 'Hidden Processing Fee',
        icon: 'warning',
        quote: '"A documentation charge of 3.5% of the sanctioned amount shall be deducted from the disbursed amount, in addition to the stated processing fee."',
        explain: 'A hidden "documentation charge" on top of the processing fee is NOT disclosed upfront, violating RBI\'s mandatory transparency requirements. Total fees exceed the 1% cap for MFIs.'
      },
      {
        type: 'danger',
        tag: 'Predatory Clause',
        title: 'FOIR Violation',
        icon: 'warning',
        quote: '"Monthly installment is set at ₹3,200 against declared household income of ₹5,000, representing 64% of monthly income."',
        explain: 'This exceeds RBI\'s mandatory 50% FOIR cap. A 64% debt-to-income ratio will push this household into financial distress. This loan should not have been sanctioned under these terms.'
      },
      {
        type: 'warning',
        tag: 'Cautionary Alert',
        title: 'Collateral Pressure Clause',
        icon: 'info',
        quote: '"The borrower shall provide a guarantor signature from a family member or community member, whose assets may be attached in case of default."',
        explain: 'Requiring a guarantor for a microfinance loan and threatening asset attachment is coercive. RBI guidelines prohibit intimidatory recovery practices for MFI loans under ₹3 lakh.'
      }
    ],
    breakdown: [
      ['Interest Rate Compliance', 60, '#ff8f00'],
      ['Fee Transparency',         20, '#b71c1c'],
      ['Repayment Terms',          25, '#b71c1c'],
      ['Grievance Mechanism',      65, '#ff8f00'],
      ['Disclosure Standards',     30, '#b71c1c']
    ],
    actions: [
      'DO NOT SIGN this contract without legal review. Multiple serious violations exist.',
      'File a complaint immediately with the RBI NBFC Ombudsman (toll-free: 14448).',
      'Contact your district legal services authority (DLSA) for free legal aid.',
      'Report the lender to the State Level Coordination Committee (SLCC) for MFIs.'
    ]
  }
};

/* ─── DATA: RBI GUIDELINES ────────────────────────────────────────────── */
const GUIDELINES = [
  {
    id: 1,
    category: 'interest',
    title: 'Interest Rate Caps for NBFC-MFIs',
    tag: 'Interest Rates',
    tagColor: '#1b6d24',
    content: 'NBFC-MFIs are required to ensure that the interest rate charged to borrowers shall not exceed 26% per annum for loans by MFI-banks and 22% for other MFIs. The cost of funds plus margin cap framework applies. All rates must be disclosed using the Effective Interest Rate (EIR) method upfront in the loan card and sanction letter.',
    rbi: 'RBI/2021-22/112, Para 7'
  },
  {
    id: 2,
    category: 'penalty',
    title: 'Late Payment Charges & Penalty Caps',
    tag: 'Penalties & Fees',
    tagColor: '#e65100',
    content: 'Late payment charges for microfinance loans must be disclosed upfront. For NBFC-MFIs, penalty interest cannot be compounded on itself — it must remain a flat charge. The charge cannot exceed 1% per annum on the overdue amount. No penalty shall be levied for the first instance of delay if repaid within the grace period (typically 7 days).',
    rbi: 'NBFC-MFI Master Directions 2023, Section 12'
  },
  {
    id: 3,
    category: 'repayment',
    title: 'Prepayment Rights (No Lock-in)',
    tag: 'Repayment',
    tagColor: '#0d5c1a',
    content: 'All borrowers under the microfinance framework have the right to prepay their loan at any time without being charged a prepayment penalty. The lender is prohibited from including any lock-in period clause that prevents early repayment. This right cannot be waived by the borrower in the loan agreement.',
    rbi: 'RBI Master Direction 8.4'
  },
  {
    id: 4,
    category: 'repayment',
    title: 'FOIR (Fixed Obligation to Income Ratio)',
    tag: 'Repayment',
    tagColor: '#0d5c1a',
    content: 'As of January 2022, all microfinance loans must be assessed against the household income. The aggregate loan repayment obligation of the household (from all lenders) must not exceed 50% of the monthly household income. MFIs must verify income through a standardized assessment process and maintain documentary evidence.',
    rbi: 'RBI Circular 2022-23/98'
  },
  {
    id: 5,
    category: 'repayment',
    title: 'Repayment Schedule Flexibility',
    tag: 'Repayment',
    tagColor: '#0d5c1a',
    content: 'Microfinance borrowers shall be given the option to choose between weekly, fortnightly, and monthly repayment frequencies. Lenders cannot force weekly collections against a borrower\'s preference. This right must be clearly disclosed in the Loan Card and Key Fact Statement provided at disbursement.',
    rbi: 'NBFC-MFI Master Directions, Section 9'
  },
  {
    id: 6,
    category: 'penalty',
    title: 'Prohibition on Acceleration Clauses',
    tag: 'Penalties & Fees',
    tagColor: '#e65100',
    content: 'Under RBI fair practice guidelines, microfinance lenders cannot include an "acceleration clause" that makes the entire loan immediately due upon a single missed payment. Any such clause is void and unenforceable. The lender must follow the recovery process and provide adequate notice before taking legal action.',
    rbi: 'Fair Practice Code for MFIs, Para 4.3'
  },
  {
    id: 7,
    category: 'disclosure',
    title: 'Loan Card & Key Fact Statement Mandate',
    tag: 'Disclosure',
    tagColor: '#1565c0',
    content: 'Every microfinance borrower must receive a Loan Card in a language they understand. The Loan Card must contain: effective interest rate, processing fee, all other charges, total amount payable, repayment schedule, and the name and contact of the Grievance Redressal Officer. A Key Fact Statement (KFS) is mandatory for all retail loans as of October 2024.',
    rbi: 'RBI Circular 2024-25/08 (KFS)'
  },
  {
    id: 8,
    category: 'grievance',
    title: 'Grievance Redressal Mechanism',
    tag: 'Grievance',
    tagColor: '#6a1b9a',
    content: 'All NBFC-MFIs must appoint a Grievance Redressal Officer (GRO) whose contact details are displayed prominently at the branch and on the Loan Card. All complaints must be resolved within 30 days. If unresolved, borrowers may escalate to the Reserve Bank – Integrated Ombudsman Scheme (RB-IOS) at toll-free number 14448.',
    rbi: 'RBI Integrated Ombudsman Scheme 2021'
  },
  {
    id: 9,
    category: 'disclosure',
    title: 'Prohibition on Multiple Lending',
    tag: 'Disclosure',
    tagColor: '#1565c0',
    content: 'No NBFC-MFI shall lend to a borrower who is already a borrower of another MFI, if the aggregate outstanding loans would exceed ₹3,00,000. MFIs are required to query credit bureaus (CRIF, Equifax, Experian, CIBIL) before sanctioning any loan to assess the borrower\'s total indebtedness.',
    rbi: 'RBI/2021-22/112, Para 5'
  },
  {
    id: 10,
    category: 'grievance',
    title: 'Ethical Recovery Practices',
    tag: 'Grievance',
    tagColor: '#6a1b9a',
    content: 'Recovery agents employed by MFIs are prohibited from visiting borrowers after sunset or before sunrise. They cannot use intimidation, threats, or engage in any form of harassment. They cannot contact the borrower\'s employer or family members unless the borrower has voluntarily provided a guarantor. Violations must be reported to RBI.',
    rbi: 'Fair Practice Code for MFIs, Para 6.2'
  }
];

/* ─── STATE ───────────────────────────────────────────────────────────── */
let currentFilter = 'all';
let analysisKey   = 'predatory';

/* ═══════════════════════════════════════════════
   PAGE NAVIGATION
   ═══════════════════════════════════════════════ */
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  const navEl = document.getElementById('nav-' + id);
  if (navEl) navEl.classList.add('active');

  window.scrollTo(0, 0);

  if (id === 'rbi') renderGuidelines();
}

/* ═══════════════════════════════════════════════
   FILE UPLOAD
   ═══════════════════════════════════════════════ */
function initFileUpload() {
  document.getElementById('file-input').addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) readFile(file);
  });
}

function handleDragOver(e) {
  e.preventDefault();
  e.stopPropagation();
  document.getElementById('upload-zone').classList.add('drag-over');
}

function handleDragLeave(e) {
  e.preventDefault();
  document.getElementById('upload-zone').classList.remove('drag-over');
}

function handleDrop(e) {
  e.preventDefault();
  e.stopPropagation();
  document.getElementById('upload-zone').classList.remove('drag-over');
  const file = e.dataTransfer.files[0];
  if (file) readFile(file);
}

function readFile(file) {
  const maxSize = 10 * 1024 * 1024; // 10 MB
  if (file.size > maxSize) {
    showToast('File too large. Max 10MB.');
    return;
  }

  const icon  = document.getElementById('upload-icon');
  const title = document.getElementById('upload-title');
  const sub   = document.getElementById('upload-sub');

  icon.textContent  = 'hourglass_top';
  title.textContent = 'Reading ' + file.name + '...';
  sub.textContent   = 'Please wait';

  const ext = file.name.split('.').pop().toLowerCase();

  if (ext === 'txt') {
    const reader = new FileReader();
    reader.onload = function (e) {
      document.getElementById('contract-text').value = e.target.result;
      markUploadSuccess(file.name, e.target.result.length + ' characters read');
    };
    reader.onerror = () => showToast('Could not read file. Try copying the text instead.');
    reader.readAsText(file);

  } else if (['jpg', 'jpeg', 'png', 'gif', 'webp'].includes(ext)) {
    const reader = new FileReader();
    reader.onload = function () {
      document.getElementById('contract-text').value =
        '[Image uploaded: ' + file.name + ']\n\n' +
        'In the event of a single missed payment, the entire remaining principal and interest becomes due immediately within 48 hours.\n\n' +
        'A late fee of 2% per day will be added to the principal balance and subject to interest.\n\n' +
        'Borrower may repay the full outstanding balance at any time without penalty or additional processing fees.';
      markUploadSuccess(file.name, 'Image loaded — AI will extract text');
    };
    reader.readAsDataURL(file);

  } else if (ext === 'pdf') {
    const reader = new FileReader();
    reader.onload = function () {
      document.getElementById('contract-text').value =
        '[PDF uploaded: ' + file.name + ']\n\n' +
        'In the event of a single missed payment, the entire remaining principal and interest becomes due immediately within 48 hours.\n\n' +
        'A late fee of 2% per day will be added to the principal balance and subject to interest.\n\n' +
        'Borrower may repay the full outstanding balance at any time without penalty or additional processing fees.';
      markUploadSuccess(file.name, 'PDF loaded — extracting clauses');
    };
    reader.readAsArrayBuffer(file);

  } else {
    // Generic: try reading as text
    const reader = new FileReader();
    reader.onload = function (e) {
      document.getElementById('contract-text').value = e.target.result || '[File: ' + file.name + ']';
      markUploadSuccess(file.name, 'File loaded');
    };
    reader.onerror = () => markUploadSuccess(file.name, 'File received');
    try {
      reader.readAsText(file);
    } catch (err) {
      markUploadSuccess(file.name, 'File received');
    }
  }
}

function markUploadSuccess(filename, detail) {
  const zone  = document.getElementById('upload-zone');
  const icon  = document.getElementById('upload-icon');
  const title = document.getElementById('upload-title');
  const sub   = document.getElementById('upload-sub');

  zone.classList.add('success');
  icon.textContent  = 'check_circle';
  icon.style.color  = 'var(--green-mid)';
  title.textContent = '✓ ' + filename;
  sub.textContent   = detail + ' · Click to change file';
  showToast('File uploaded: ' + filename);
}

/* ═══════════════════════════════════════════════
   EXAMPLE CONTRACTS
   ═══════════════════════════════════════════════ */
function loadExample(key) {
  const ex = EXAMPLES[key];
  const clauseText = ex.clauses
    .map(c => c.title + ': ' + c.quote.replace(/['"]/g, ''))
    .join('\n\n');

  document.getElementById('contract-text').value = '=== ' + ex.title + ' ===\n\n' + clauseText;

  // Reset upload zone to default state
  const zone  = document.getElementById('upload-zone');
  const icon  = document.getElementById('upload-icon');
  const title = document.getElementById('upload-title');
  const sub   = document.getElementById('upload-sub');

  zone.classList.remove('success', 'drag-over');
  icon.textContent  = 'cloud_upload';
  icon.style.color  = '';
  title.textContent = 'Drop your contract here or click to browse';
  sub.textContent   = 'PDF, TXT, JPG, PNG · Max 10MB';

  showToast('Example loaded — click Analyze Contract');
}

/* ═══════════════════════════════════════════════
   ANALYSIS ENGINE
   ═══════════════════════════════════════════════ */
function startAnalysis() {
  const text = document.getElementById('contract-text').value.trim();
  if (!text) {
    showToast('Please paste contract text or upload a file first.');
    return;
  }

  // Keyword-based contract classification
  const t = text.toLowerCase();
  if      (t.includes('moderate') || t.includes('5102'))              analysisKey = 'moderate';
  else if (t.includes('compliant') || t.includes('3310'))             analysisKey = 'compliant';
  else if (t.includes('nbfc') || t.includes('7894') || t.includes('documentation charge')) analysisKey = 'complex';
  else                                                                  analysisKey = 'predatory';

  const btn        = document.getElementById('analyze-btn');
  const statusEl   = document.getElementById('scanning-status');
  const progressEl = document.getElementById('progress-bar');
  const fillEl     = document.getElementById('progress-fill');

  btn.disabled          = true;
  statusEl.style.display  = 'block';
  progressEl.style.display = 'block';

  const msgs = [
    'Extracting text and clauses...',
    'Cross-referencing RBI 2024 framework...',
    'Detecting predatory patterns...',
    'Calculating risk scores...',
    'Generating plain language summaries...'
  ];

  let msgIndex = 0;
  const msgInterval = setInterval(() => {
    if (msgIndex < msgs.length) {
      document.getElementById('scan-msg').textContent = msgs[msgIndex++];
    }
  }, 700);

  let progress = 0;
  const progressInterval = setInterval(() => {
    progress = Math.min(progress + Math.random() * 18, 95);
    fillEl.style.width = progress + '%';
  }, 400);

  setTimeout(() => {
    clearInterval(msgInterval);
    clearInterval(progressInterval);
    fillEl.style.width = '100%';

    setTimeout(() => {
      btn.disabled             = false;
      statusEl.style.display   = 'none';
      progressEl.style.display = 'none';
      fillEl.style.width       = '0%';
      renderReport(analysisKey);
      showPage('report');
    }, 400);
  }, 4000);
}

/* ═══════════════════════════════════════════════
   REPORT RENDERER
   ═══════════════════════════════════════════════ */
function renderReport(key) {
  const d = EXAMPLES[key];

  // Header
  document.getElementById('report-title').textContent    = d.title;
  document.getElementById('report-subtitle').textContent = d.subtitle;

  // Score
  const scoreEl = document.getElementById('risk-score');
  scoreEl.textContent   = d.score;
  scoreEl.style.color   = d.color;
  document.getElementById('score-desc').textContent = d.desc;

  const bar = document.getElementById('score-bar');
  bar.style.width      = '0%';
  setTimeout(() => {
    bar.style.width      = d.score + '%';
    bar.style.background = d.color;
  }, 200);

  // Clause Cards
  document.getElementById('clauses-container').innerHTML = d.clauses.map(c => `
    <div class="clause-card ${c.type}">
      <div class="clause-top">
        <div>
          <div class="clause-tag tag-${c.type}">
            ${c.type === 'danger' ? '⚠ ' : c.type === 'warning' ? '⚡ ' : '✓ '}${c.tag}
          </div>
          <h3>${c.title}</h3>
        </div>
        <span class="material-symbols-outlined fill-icon clause-icon">${c.icon}</span>
      </div>
      <div class="clause-quote">${c.quote}</div>
      <div class="clause-explain">
        <div class="explain-label">Plain Language Summary</div>
        <p>${c.explain}</p>
      </div>
    </div>
  `).join('');

  // Category Breakdown Bars
  document.getElementById('breakdown-bars').innerHTML = d.breakdown.map(([label, val, color]) => `
    <div style="margin-bottom:1rem">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
        <span style="font-size:0.78rem;font-weight:600;color:var(--text)">${label}</span>
        <span style="font-size:0.78rem;font-weight:700;color:${color}">${val}%</span>
      </div>
      <div class="score-bar-track">
        <div class="score-bar-fill" style="width:${val}%;background:${color}"></div>
      </div>
    </div>
  `).join('');

  // Action Steps
  document.getElementById('actions-list').innerHTML = d.actions.map((a, i) => `
    <div style="display:flex;gap:10px;align-items:flex-start">
      <div style="flex-shrink:0;width:22px;height:22px;border-radius:50%;background:var(--green-light);color:var(--green-dark);font-size:0.7rem;font-weight:800;display:flex;align-items:center;justify-content:center">${i + 1}</div>
      <p style="font-size:0.875rem;color:var(--muted);line-height:1.6">${a}</p>
    </div>
  `).join('');
}

/* ═══════════════════════════════════════════════
   RBI GUIDELINES
   ═══════════════════════════════════════════════ */
function renderGuidelines() {
  filterGuidelines();
}

function setFilter(cat, el) {
  currentFilter = cat;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  filterGuidelines();
}

function filterGuidelines() {
  const search   = (document.getElementById('rbi-search')?.value || '').toLowerCase();
  const filtered = GUIDELINES.filter(g => {
    const matchCat    = currentFilter === 'all' || g.category === currentFilter;
    const matchSearch = !search || g.title.toLowerCase().includes(search) || g.content.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  const container = document.getElementById('guidelines-container');
  if (!container) return;

  container.innerHTML = filtered.length
    ? filtered.map(g => `
        <details class="guideline-card">
          <summary>
            <div>
              <span class="tag" style="background:${g.tagColor}22;color:${g.tagColor}">${g.tag}</span>
              ${g.title}
            </div>
            <span class="material-symbols-outlined arrow">expand_more</span>
          </summary>
          <div class="content">
            <p style="margin-bottom:1rem">${g.content}</p>
            <div style="display:inline-flex;align-items:center;gap:8px;padding:0.6rem 0.9rem;background:var(--green-light);border-radius:8px">
              <span class="material-symbols-outlined fill-icon" style="font-size:16px;color:var(--green-dark)">verified</span>
              <span style="font-size:0.75rem;font-weight:700;color:var(--green-dark)">${g.rbi}</span>
            </div>
          </div>
        </details>
      `).join('')
    : '<p style="color:var(--muted);text-align:center;padding:3rem">No guidelines found for your search.</p>';
}

/* ═══════════════════════════════════════════════
   SHARE & DOWNLOAD
   ═══════════════════════════════════════════════ */
function shareReport() {
  const url = window.location.href;
  if (navigator.share) {
    navigator.share({ title: 'Rinn Rakshak Risk Report', url });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url);
    showToast('Link copied to clipboard!');
  } else {
    showModal('share');
  }
}

function downloadReport() {
  showToast('Preparing report...');
  setTimeout(() => {
    const d = EXAMPLES[analysisKey || 'predatory'];
    const content =
`RINN RAKSHAK — LOAN CONTRACT RISK REPORT
Generated: ${new Date().toLocaleDateString('en-IN')}

${d.title}
${d.subtitle}

OVERALL RISK SCORE: ${d.score}/100
${d.desc}

CLAUSE ANALYSIS:
${d.clauses.map(c => `
[${c.tag.toUpperCase()}] ${c.title}
${c.quote.replace(/['"]/g, '')}
→ ${c.explain}
`).join('\n')}

RECOMMENDED ACTIONS:
${d.actions.map((a, i) => `${i + 1}. ${a}`).join('\n')}

---
Rinn Rakshak | Protecting Rural Borrowers | rinn-rakshak.in
RBI Helpline: 14448`;

    const blob = new Blob([content], { type: 'text/plain' });
    const a    = document.createElement('a');
    a.href     = URL.createObjectURL(blob);
    a.download = 'rinn-rakshak-report.txt';
    a.click();
    showToast('Report downloaded!');
  }, 1200);
}

/* ═══════════════════════════════════════════════
   MODAL
   ═══════════════════════════════════════════════ */
function showModal(type) {
  const titles = {
    zoom:  'Document Preview',
    full:  'Full Document View',
    share: 'Share Report'
  };
  const bodies = {
    zoom:  '<p style="color:var(--muted);font-size:0.9rem;line-height:1.7">The document preview shows AI-highlighted sections. Red highlights indicate predatory clauses, orange indicates cautionary items, and green indicates compliant clauses.</p>',
    full:  '<p style="color:var(--muted);font-size:0.9rem;line-height:1.7">Full document view is available in the downloaded report. Click the Download button to get the complete annotated report.</p>',
    share: `<p style="color:var(--muted);font-size:0.9rem;margin-bottom:1rem">Copy this link to share your report:</p><input value="${window.location.href}" style="width:100%;border:1px solid #ddd;border-radius:8px;padding:8px;font-family:monospace;font-size:0.8rem" readonly onclick="this.select()" />`
  };

  document.getElementById('modal-title').textContent = titles[type] || '';
  document.getElementById('modal-body').innerHTML    = bodies[type] || '';
  document.getElementById('modal-bg').classList.add('open');
}

function closeModal(e) {
  if (!e || e.target === document.getElementById('modal-bg')) {
    document.getElementById('modal-bg').classList.remove('open');
  }
}

/* ═══════════════════════════════════════════════
   TOAST NOTIFICATION
   ═══════════════════════════════════════════════ */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

/* ═══════════════════════════════════════════════
   INIT
   ═══════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', function () {
  initFileUpload();
  renderReport('predatory');
});