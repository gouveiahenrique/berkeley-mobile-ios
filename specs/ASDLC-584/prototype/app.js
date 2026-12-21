// ASDLC-584 — All Day Event Time Row Fix
// Navigation engine + comparison mode toggle

// ── State ──────────────────────────────────────────────────────────────────

let currentMode = 'fix'; // 'fix' | 'bug'

// ── Navigation engine ──────────────────────────────────────────────────────

function pushScreen(id) {
  const current = document.querySelector('.screen.active');
  const next = document.getElementById(id);
  if (!next || next === current) return;

  if (current) {
    current.classList.add('exiting');
    setTimeout(() => {
      current.classList.remove('active', 'exiting');
      current.style.transform = 'translateX(-28%)';
    }, 10);
  }

  next.style.transform = 'translateX(100%)';
  next.style.opacity = '0';
  next.classList.add('active');
  requestAnimationFrame(() => {
    next.style.transition = 'transform 300ms ease, opacity 300ms ease';
    next.style.transform = 'translateX(0)';
    next.style.opacity = '1';
    next.style.pointerEvents = 'all';
  });
}

function popScreen() {
  // No-op in single-screen prototype; nav back would return to Events list
}

// ── Comparison mode toggle ─────────────────────────────────────────────────
// Switches the time row between:
//   fix  → "All Day" pill  (the correct behavior per ASDLC-584)
//   bug  → "12:00 AM" text (the existing broken behavior)

function showMode(mode) {
  if (mode === currentMode) return;
  currentMode = mode;

  const pill     = document.getElementById('all-day-pill');
  const bugTime  = document.getElementById('bug-time');
  const btnFix   = document.getElementById('btn-fix');
  const btnBug   = document.getElementById('btn-bug');

  if (mode === 'fix') {
    // Show the All Day pill; hide the misleading time string
    pill.style.display    = 'inline-flex';
    bugTime.style.display = 'none';

    btnFix.classList.add('active');
    btnBug.classList.remove('active');

    // Brief pop animation to draw attention to the new element
    pill.classList.add('entering');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        pill.classList.remove('entering');
      });
    });
  } else {
    // Show the bug state: misleading time string
    pill.style.display    = 'none';
    bugTime.style.display = 'inline';

    btnFix.classList.remove('active');
    btnBug.classList.add('active');
  }
}

// ── Init ───────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Start in fixed state
  showMode('fix');
});
