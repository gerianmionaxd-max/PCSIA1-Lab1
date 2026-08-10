const menuItems = document.querySelectorAll('.menu-item');
const loginScreen = document.getElementById('loginScreen');
const dashboardApp = document.getElementById('dashboardApp');
const loginForm = document.getElementById('loginForm');
const signoutButton = document.querySelector('.signout-btn');
const sectionPanels = document.querySelectorAll('.section-panel');
const sectionTitle = document.getElementById('sectionTitle');
const refreshButton = document.querySelector('.refresh-btn');
const statusNote = document.querySelector('.site-footer p');
const tableCard = document.querySelector('.table-card');
const filterForm = document.querySelector('.filter-bar');
const searchBox = document.querySelector('.search-box');
const rows = Array.from(document.querySelectorAll('tbody tr[data-guard]'));
const entriesCount = document.querySelector('.entries-count');
const exportButtons = document.querySelectorAll('.export-btn');
const guardPopover = document.getElementById('guardPopover');
const defaultLocation = 'All Locations';
const defaultShift = 'All shifts';
const defaultDate = '02/02/2021';
const popoverPhoto = document.getElementById('popoverPhoto');
const popoverName = document.getElementById('popoverName');
const popoverId = document.getElementById('popoverId');
const popoverUniqueId = document.getElementById('popoverUniqueId');
const popoverBarcode = document.getElementById('popoverBarcode');
const popoverPosting = document.getElementById('popoverPosting');
const popoverShift = document.getElementById('popoverShift');
const popoverStatus = document.getElementById('popoverStatus');
const popoverUnit = document.getElementById('popoverUnit');
const popoverContact = document.getElementById('popoverContact');
const popoverEmail = document.getElementById('popoverEmail');
const popoverRegistered = document.getElementById('popoverRegistered');
const popoverHistory = document.getElementById('popoverHistory');
const popoverClose = document.querySelector('.popover-close');
const historyPopover = document.getElementById('historyPopover');
const historyPopoverName = document.getElementById('historyPopoverName');
const historyTimeline = document.getElementById('historyTimeline');
const historyPopoverClose = document.querySelector('.history-popover-close');
const historyMenuButtons = document.querySelectorAll('.history-menu-btn');
const approvedGuardsButton = document.getElementById('approvedGuardsButton');
const approvedPopover = document.getElementById('approvedPopover');
const approvedPopoverClose = document.querySelector('.approved-popover-close');
const exportPayrollExcel = document.getElementById('exportPayrollExcel');
const downloadPayrollPdf = document.getElementById('downloadPayrollPdf');
const totalPayrollButton = document.getElementById('totalPayrollButton');
const pendingSalaryButton = document.getElementById('pendingSalaryButton');
const payrollPopover = document.getElementById('payrollPopover');
const payrollPopoverClose = document.querySelector('.payroll-popover-close');
const payrollPopoverTitle = document.getElementById('payrollPopoverTitle');
const payrollPopoverSubtitle = document.getElementById('payrollPopoverSubtitle');
const payrollPopoverContent = document.getElementById('payrollPopoverContent');
const payrollLocationFilter = document.getElementById('payrollLocationFilter');
const payrollSupervisorFilter = document.getElementById('payrollSupervisorFilter');
const payrollGuardSearch = document.getElementById('payrollGuardSearch');
const payrollEntries = Array.from(document.querySelectorAll('[data-payroll-entry]'));
const approveAllPending = document.getElementById('approveAllPending');
const flagForReview = document.getElementById('flagForReview');
const payrollActionNote = document.getElementById('payrollActionNote');

const panelMap = {
  payroll: 'Payroll Overview',
  'posting-history': 'Posting History',
  help: 'Help',
  'guard-info': 'Guard Information',
  attendance: 'Daily Attendance',
  'self-view': 'My Attendance'
};

menuItems.forEach((item) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();

    menuItems.forEach((link) => link.classList.remove('active'));
    item.classList.add('active');

    const target = item.textContent.trim().toLowerCase().replace(/\s+/g, '-');
    const mappedPanel = target === 'guard-info' ? 'guard-info' : target;

    sectionPanels.forEach((panel) => {
      panel.classList.toggle('active', panel.dataset.panel === mappedPanel);
    });

    if (sectionTitle) {
      sectionTitle.textContent = 'Z-James Security Agency';
    }

    if (statusNote) {
      statusNote.textContent = `Developed by: Gerian Miona • Angelo Narsico • Isaac Ojagan | Active Section: ${item.textContent.trim()}`;
    }
  });
});

const showPopover = (row) => {
  const name = row.dataset.name || '';
  const id = row.dataset.id || '';
  const uniqueId = row.dataset.uniqueId || '';
  const barcode = row.dataset.barcode || '';
  const posting = row.dataset.location || '';
  const shift = row.dataset.shift || '';
  const status = row.dataset.status || '';
  const unit = row.dataset.unit || '';
  const contact = row.dataset.contact || '';
  const email = row.dataset.email || '';
  const registered = row.dataset.registered || '';
  const history = row.dataset.history || '';
  const photo = row.dataset.photo || 'NA';
  const photoFile = row.dataset.photoFile || '';

  if (popoverName) popoverName.textContent = name;
  if (popoverId) popoverId.textContent = id;
  if (popoverUniqueId) popoverUniqueId.textContent = uniqueId;
  if (popoverBarcode) popoverBarcode.textContent = barcode;
  if (popoverPosting) popoverPosting.textContent = posting;
  if (popoverShift) popoverShift.textContent = shift;
  if (popoverStatus) popoverStatus.textContent = status;
  if (popoverUnit) popoverUnit.textContent = unit;
  if (popoverContact) popoverContact.textContent = contact;
  if (popoverEmail) popoverEmail.textContent = email;
  if (popoverRegistered) popoverRegistered.textContent = registered;
  if (popoverHistory) popoverHistory.textContent = history;
  if (popoverPhoto) {
    popoverPhoto.innerHTML = photoFile
      ? `<img src="${photoFile}" alt="${name}" />`
      : photo;
  }

  if (guardPopover) {
    guardPopover.classList.add('show');
    guardPopover.setAttribute('aria-hidden', 'false');
  }
};

const hidePopover = () => {
  if (guardPopover) {
    guardPopover.classList.remove('show');
    guardPopover.setAttribute('aria-hidden', 'true');
  }
};

rows.forEach((row) => {
  row.addEventListener('click', () => showPopover(row));
});

if (popoverClose) {
  popoverClose.addEventListener('click', hidePopover);
}

document.addEventListener('click', (event) => {
  if (guardPopover && !guardPopover.contains(event.target) && !rows.some((row) => row.contains(event.target))) {
    hidePopover();
  }
});

const hideHistoryPopover = () => {
  if (historyPopover) {
    historyPopover.classList.remove('show');
    historyPopover.setAttribute('aria-hidden', 'true');
  }
};

loginForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  loginScreen.hidden = true;
  dashboardApp.hidden = false;
});

signoutButton?.addEventListener('click', () => {
  dashboardApp.hidden = true;
  loginScreen.hidden = false;
  loginForm.reset();
});

historyMenuButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const name = button.dataset.historyName || 'Posting History';
    const history = (button.dataset.postingHistory || '').split(';').filter(Boolean);

    if (historyPopoverName) historyPopoverName.textContent = name;
    if (historyTimeline) {
      historyTimeline.replaceChildren();
      history.forEach((entry) => {
        const [posting, date, time] = entry.split('|');
        const item = document.createElement('tr');
        const location = document.createElement('td');
        location.textContent = posting || '';
        const dateCell = document.createElement('td');
        dateCell.textContent = date || '';
        const timeCell = document.createElement('td');
        timeCell.textContent = time || '';
        item.append(location, dateCell, timeCell);
        historyTimeline.append(item);
      });
    }

    if (historyPopover) {
      historyPopover.classList.add('show');
      historyPopover.setAttribute('aria-hidden', 'false');
    }
  });
});

historyPopoverClose?.addEventListener('click', hideHistoryPopover);

document.addEventListener('click', (event) => {
  if (historyPopover && !historyPopover.contains(event.target) && !Array.from(historyMenuButtons).some((button) => button.contains(event.target))) {
    hideHistoryPopover();
  }
});

const hideApprovedPopover = () => {
  if (approvedPopover) {
    approvedPopover.classList.remove('show');
    approvedPopover.setAttribute('aria-hidden', 'true');
  }
};

approvedGuardsButton?.addEventListener('click', () => {
  approvedPopover?.classList.add('show');
  approvedPopover?.setAttribute('aria-hidden', 'false');
});

approvedPopoverClose?.addEventListener('click', hideApprovedPopover);

document.addEventListener('click', (event) => {
  if (approvedPopover && !approvedPopover.contains(event.target) && !approvedGuardsButton?.contains(event.target)) {
    hideApprovedPopover();
  }
});

exportPayrollExcel?.addEventListener('click', () => {
  const csv = 'Posting Location,Guards,Approved Payroll,Pending Payroll,Total Cost\nNorth Gate,34,42120,10450,52570\nSouth Entry,28,31860,8730,40590\nCentral Office,30,22680,12800,35480';
  const file = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'payroll-breakdown.csv';
  link.click();
  URL.revokeObjectURL(link.href);
});

downloadPayrollPdf?.addEventListener('click', () => window.print());

const hidePayrollPopover = () => {
  payrollPopover?.classList.remove('show');
  payrollPopover?.setAttribute('aria-hidden', 'true');
};

const showPayrollPopover = (title, subtitle, content) => {
  if (payrollPopoverTitle) payrollPopoverTitle.textContent = title;
  if (payrollPopoverSubtitle) payrollPopoverSubtitle.textContent = subtitle;
  if (payrollPopoverContent) payrollPopoverContent.innerHTML = content;
  payrollPopover?.classList.add('show');
  payrollPopover?.setAttribute('aria-hidden', 'false');
};

totalPayrollButton?.addEventListener('click', () => showPayrollPopover('Total Payroll', 'Current payroll period', '<ul class="payroll-summary-list"><li>Approved payroll: <strong>₱ 96,660</strong></li><li>Pending payroll: <strong>₱ 31,980</strong></li><li>Total guards: <strong>92</strong></li></ul>'));
pendingSalaryButton?.addEventListener('click', () => showPayrollPopover('Pending Salary', 'Guards awaiting payroll approval', '<ul class="payroll-summary-list"><li>Junmar Fajardo — <strong>₱ 13,920</strong></li><li>Two additional guard entries — <strong>₱ 18,060</strong></li></ul>'));

document.querySelectorAll('.guard-drilldown').forEach((button) => {
  button.addEventListener('click', () => {
    const guard = button.dataset.guard;
    const details = guard === 'Junmar Fajardo'
      ? ['₱ 14,500', '₱ 1,200', '₱ 1,780', '₱ 13,920']
      : guard === 'Scottie Pippen'
        ? ['₱ 13,200', '₱ 840', '₱ 1,440', '₱ 12,600']
        : ['₱ 14,800', '₱ 1,050', '₱ 1,810', '₱ 14,040'];
    showPayrollPopover(guard, 'Individual payroll details', `<div class="payroll-detail-grid"><div><span>Base Pay</span><strong>${details[0]}</strong></div><div><span>Overtime</span><strong>${details[1]}</strong></div><div><span>Deductions</span><strong>${details[2]}</strong></div><div><span>Net Pay</span><strong>${details[3]}</strong></div></div>`);
  });
});

payrollPopoverClose?.addEventListener('click', hidePayrollPopover);
document.addEventListener('click', (event) => {
  if (payrollPopover && !payrollPopover.contains(event.target) && !event.target.closest('.mini-card, .guard-drilldown')) hidePayrollPopover();
});

const filterPayrollEntries = () => {
  const location = payrollLocationFilter?.value || 'all';
  const supervisor = payrollSupervisorFilter?.value || 'all';
  const name = payrollGuardSearch?.value.trim().toLowerCase() || '';
  payrollEntries.forEach((row) => {
    const match = (location === 'all' || row.dataset.location === location) && (supervisor === 'all' || row.dataset.supervisor === supervisor) && (!name || row.textContent.toLowerCase().includes(name));
    row.style.display = match ? '' : 'none';
  });
};

payrollLocationFilter?.addEventListener('change', filterPayrollEntries);
payrollSupervisorFilter?.addEventListener('change', filterPayrollEntries);
payrollGuardSearch?.addEventListener('input', filterPayrollEntries);
approveAllPending?.addEventListener('click', () => { if (payrollActionNote) payrollActionNote.textContent = 'All pending entries have been submitted for approval.'; });
flagForReview?.addEventListener('click', () => { if (payrollActionNote) payrollActionNote.textContent = 'Selected payroll entries have been flagged for review.'; });

if (filterForm && searchBox) {
  const locationSelect = document.getElementById('locationFilter');
  const shiftSelect = document.getElementById('shiftFilter');
  const dateInput = document.getElementById('dateFilter');

  const applyFilters = () => {
    const locationValue = locationSelect?.value.toLowerCase() || '';
    const shiftValue = shiftSelect?.value.toLowerCase() || '';
    const dateValue = dateInput?.value.trim() || '';
    const searchValue = searchBox.value.trim().toLowerCase();

    const visibleRows = rows.filter((row) => {
      const location = (row.dataset.location || '').toLowerCase();
      const shift = (row.dataset.shift || '').toLowerCase();
      const guardId = (row.dataset.id || '').toLowerCase();
      const rowDate = (row.dataset.date || '').trim();

      const locationMatch = locationValue === 'all locations' || location.includes(locationValue);
      const shiftMatch = shiftValue === 'all shifts' || shift.includes(shiftValue);
      const dateMatch = !dateValue || rowDate === dateValue;
      const searchMatch = !searchValue || guardId.includes(searchValue);

      const isVisible = locationMatch && shiftMatch && dateMatch && searchMatch;
      row.style.display = isVisible ? '' : 'none';
      return isVisible;
    });

    if (entriesCount) {
      const visibleCount = visibleRows.length;
      const registeredCount = rows.length;
      const entryLabel = registeredCount === 1 ? 'entry' : 'entries';
      entriesCount.textContent = visibleCount
        ? `Showing 1–${visibleCount} of ${registeredCount} registered ${entryLabel}`
        : `Showing 0 of ${registeredCount} registered ${entryLabel}`;
    }
  };

  const resetFilters = () => {
    if (locationSelect) locationSelect.value = defaultLocation;
    if (shiftSelect) shiftSelect.value = defaultShift;
    if (dateInput) dateInput.value = defaultDate;
    if (searchBox) searchBox.value = '';
    applyFilters();
  };

  locationSelect?.addEventListener('change', applyFilters);
  shiftSelect?.addEventListener('change', applyFilters);
  dateInput?.addEventListener('input', applyFilters);
  searchBox.addEventListener('input', applyFilters);
  applyFilters();

  refreshButton?.addEventListener('click', () => {
    resetFilters();
    if (tableCard) {
      tableCard.classList.add('highlight');
      setTimeout(() => tableCard.classList.remove('highlight'), 1200);
    }
  });
}

exportButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (validationMessage) {
      const type = button.classList.contains('csv-btn') ? 'CSV' : 'Excel';
      validationMessage.textContent = `Validation status: ${type} export prepared.`;
      validationMessage.className = 'validation-message';
    }
  });
});

