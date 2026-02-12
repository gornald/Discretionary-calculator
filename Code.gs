/*******************************************************
 * Discretionary $250 Builder — Standalone Web App
 * - Prices are stored ONLY in Script Properties (server-side).
 * - Employees never see prices (client only sees names + quantities).
 * - Access protected by a PIN/token gate.
 *
 * Setup:
 *  1) Paste this into Code.gs
 *  2) Paste Index.html (below) into an HTML file named "Index"
 *  3) Run seedDefaultsOnce() one time (as you) to set defaults
 *  4) Deploy as Web App (Execute as: Me)
 *******************************************************/

const APP_VERSION = 'Discretionary-250-Builder v1';
const PROP_TOKEN = 'DISC_TOKEN';
const PROP_RATES_JSON = 'DISC_RATES_JSON';
const PROP_TARGET_CENTS = 'DISC_TARGET_CENTS';
const PROP_TOLERANCE_CENTS = 'DISC_TOLERANCE_CENTS';

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Discretionary $250 Builder')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.DEFAULT);
}

/**
 * Run once (you only) to seed properties.
 * After that, you can edit rates via Script Properties if you want.
 */
function seedDefaultsOnce() {
  const props = PropertiesService.getScriptProperties();

  // Set a PIN/token employees must enter (change this!)
  if (!props.getProperty(PROP_TOKEN)) {
    props.setProperty(PROP_TOKEN, 'CHANGE-ME-TO-A-SECRET-PIN');
  }

  // Target + tolerance (in cents)
  if (!props.getProperty(PROP_TARGET_CENTS)) props.setProperty(PROP_TARGET_CENTS, String(25000));
  if (!props.getProperty(PROP_TOLERANCE_CENTS)) props.setProperty(PROP_TOLERANCE_CENTS, String(500)); // +/- $5

  // Rates (hidden). Keep these aligned to your master list.
  // unit: what the employee enters
  // cents: internal value per unit (employees never see)
  // max: cap used for suggestions (keeps combos realistic)
  const defaultRates = [
    { key: 'entry_glass',           label: 'Entry glass - all entrances',         unit: 'entry',  cents: 6000, max: 3 },
    { key: 'stove_sides',           label: 'Stove sides',                         unit: 'side',   cents: 1500, max: 6 },
    { key: 'oven_interior',         label: 'Oven interior (time varies)',         unit: 'oven',   cents: 2000, max: 5 },
    { key: 'upholstery',            label: 'Upholstery spot cleaning',            unit: 'spot',   cents: 250,  max: 80 },
    { key: 'lights_dust',           label: 'Light dusting',                       unit: 'light',  cents: 200,  max: 100 },
    { key: 'lights_clean',          label: 'Light cleaning (wet/removal)',        unit: 'light',  cents: 500,  max: 50 },
    { key: 'vents_dust',            label: 'Vent dusting',                        unit: 'vent',   cents: 100,  max: 100 },
    { key: 'vents_clean',           label: 'Vent cleaning (remove + detail)',     unit: 'vent',   cents: 400,  max: 60 },
    { key: 'door_handles',          label: 'Door handles (polish)',               unit: 'handle', cents: 250,  max: 80 },
    { key: 'kick_guards',           label: 'Kick guards',                         unit: 'guard',  cents: 250,  max: 80 },
    { key: 'basketball_clean',      label: 'Basketball backboards (set)',         unit: 'set',    cents: 3500, max: 3 },
    { key: 'chalkboard_trays',      label: 'Chalkboard trays',                    unit: 'tray',   cents: 50,   max: 200 },
    { key: 'baptism_acid',          label: 'Baptism acid wash',                   unit: 'job',    cents: 10000, max: 0 },
    { key: 'baptism_glass',         label: 'Baptism glass and mirror (PRIORITY)', unit: 'job',    cents: 3000, max: 2 },
    { key: 'janitor_sink',          label: 'Janitor sink',                        unit: 'sink',   cents: 2500, max: 5 },
    { key: 'scuff_marks',           label: 'Scuff marks removal',                unit: 'area',   cents: 500,  max: 40 },
    { key: 'carpet_extract',        label: 'Carpet extraction',                   unit: 'sq ft',  cents: 22,   max: 1000 },
    { key: 'tile_scrub',            label: 'Tile scrub',                          unit: 'sq ft',  cents: 35,   max: 700 },
    { key: 'strip_wax',             label: 'Strip & wax',                         unit: 'sq ft',  cents: 110,  max: 230 },
    { key: 'custom_time',           label: 'Custom task (time-based, $30/hr)',    unit: 'minutes',cents: 50,   max: 300 }
  ];

  if (!props.getProperty(PROP_RATES_JSON)) {
    props.setProperty(PROP_RATES_JSON, JSON.stringify(defaultRates));
  }

  return {
    ok: true,
    message: 'Seeded defaults (or already present). Update Script Properties as needed.',
    version: APP_VERSION
  };
}

/**
 * FORCE RESET - Deletes old rates and creates new ones.
 * Run this after updating Code.gs to fix baptism acid wash appearing in suggestions.
 */
function forceResetRates() {
  const props = PropertiesService.getScriptProperties();
  
  // Delete old rates
  props.deleteProperty(PROP_RATES_JSON);
  
  // Recreate with new defaults
  const defaultRates = [
    { key: 'entry_glass',           label: 'Entry glass - all entrances',         unit: 'entry',  cents: 6000, max: 3 },
    { key: 'stove_sides',           label: 'Stove sides',                         unit: 'side',   cents: 1500, max: 6 },
    { key: 'oven_interior',         label: 'Oven interior (time varies)',         unit: 'oven',   cents: 2000, max: 5 },
    { key: 'upholstery',            label: 'Upholstery spot cleaning',            unit: 'spot',   cents: 250,  max: 80 },
    { key: 'lights_dust',           label: 'Light dusting',                       unit: 'light',  cents: 200,  max: 100 },
    { key: 'lights_clean',          label: 'Light cleaning (wet/removal)',        unit: 'light',  cents: 500,  max: 50 },
    { key: 'vents_dust',            label: 'Vent dusting',                        unit: 'vent',   cents: 100,  max: 100 },
    { key: 'vents_clean',           label: 'Vent cleaning (remove + detail)',     unit: 'vent',   cents: 400,  max: 60 },
    { key: 'door_handles',          label: 'Door handles (polish)',               unit: 'handle', cents: 250,  max: 80 },
    { key: 'kick_guards',           label: 'Kick guards',                         unit: 'guard',  cents: 250,  max: 80 },
    { key: 'basketball_clean',      label: 'Basketball backboards (set)',         unit: 'set',    cents: 3500, max: 3 },
    { key: 'chalkboard_trays',      label: 'Chalkboard trays',                    unit: 'tray',   cents: 50,   max: 200 },
    { key: 'baptism_acid',          label: 'Baptism acid wash',                   unit: 'job',    cents: 10000, max: 0 },
    { key: 'baptism_glass',         label: 'Baptism glass and mirror (PRIORITY)', unit: 'job',    cents: 3000, max: 2 },
    { key: 'janitor_sink',          label: 'Janitor sink',                        unit: 'sink',   cents: 2500, max: 5 },
    { key: 'scuff_marks',           label: 'Scuff marks removal',                unit: 'area',   cents: 500,  max: 40 },
    { key: 'carpet_extract',        label: 'Carpet extraction',                   unit: 'sq ft',  cents: 22,   max: 1000 },
    { key: 'tile_scrub',            label: 'Tile scrub',                          unit: 'sq ft',  cents: 35,   max: 700 },
    { key: 'strip_wax',             label: 'Strip & wax',                         unit: 'sq ft',  cents: 110,  max: 230 },
    { key: 'custom_time',           label: 'Custom task (time-based, $30/hr)',    unit: 'minutes',cents: 50,   max: 300 }
  ];
  
  props.setProperty(PROP_RATES_JSON, JSON.stringify(defaultRates));
  
  return {
    ok: true,
    message: 'Rates FORCE RESET complete. Baptism acid wash max is now 0 and will NOT appear in suggestions.',
    version: APP_VERSION,
    baptismAcidMax: 0
  };
}

/**
 * Return the public task catalog (NO PRICES).
 */
function getCatalog(pin) {
  _requirePin(pin);
  const rates = _getRates();
  return {
    ok: true,
    version: APP_VERSION,
    targetLabel: '$250 target (prices hidden)',
    tasks: rates.map(r => ({ key: r.key, label: r.label, unit: r.unit }))
  };
}

/**
 * Compute status and suggestions.
 * @param pin string
 * @param basket array of {key, qty}
 */
function compute(pin, basket) {
  _requirePin(pin);

  const rates = _getRates();
  const rateByKey = new Map(rates.map(r => [r.key, r]));

  const cleaned = _sanitizeBasket(basket, rateByKey);
  const subtotal = _subtotalCents(cleaned, rateByKey);

  const target = _getIntProp(PROP_TARGET_CENTS, 25000);
  const tol = _getIntProp(PROP_TOLERANCE_CENTS, 500);

  const remaining = target - subtotal;
  const met = (Math.abs(remaining) <= tol) || (remaining <= 0);

  if (met) {
    return {
      ok: true,
      status: 'MET',
      message: remaining <= 0
        ? 'Target met (or exceeded).'
        : 'Target met (within tolerance).',
      basket: cleaned,
      suggestions: []
    };
  }

  // Need more work — generate combos to fill remaining within tolerance
  const suggestions = _suggestCombos({
    remainingCents: remaining,
    toleranceCents: tol,
    rates,
    basket: cleaned,
    maxSuggestions: 10,
    maxLinesPerCombo: 4,
    maxNodes: 50000  // Increased to find more diverse options
  });

  return {
    ok: true,
    status: 'NEED_MORE',
    message: 'Not at target yet — pick one of the suggested add-on combos.',
    basket: cleaned,
    suggestions
  };
}

/* =========================
   Internals
========================= */

function _requirePin(pin) {
  const props = PropertiesService.getScriptProperties();
  const expected = props.getProperty(PROP_TOKEN) || '';
  if (!expected) throw new Error('Server is missing DISC_TOKEN. Run seedDefaultsOnce().');

  const provided = String(pin || '').trim();
  if (!provided) throw new Error('PIN required.');
  if (provided !== expected) throw new Error('Invalid PIN.');
}

function _getRates() {
  const props = PropertiesService.getScriptProperties();
  const raw = props.getProperty(PROP_RATES_JSON) || '';
  if (!raw) throw new Error('Server is missing DISC_RATES_JSON. Run seedDefaultsOnce().');

  let rates;
  try { rates = JSON.parse(raw); } catch (e) { throw new Error('Rates JSON is invalid.'); }

  // Validate essentials
  rates.forEach(r => {
    if (!r.key || !r.label || !r.unit) throw new Error('Rates missing key/label/unit.');
    if (!Number.isFinite(Number(r.cents))) throw new Error(`Rate "${r.key}" cents must be a number.`);
    if (!Number.isFinite(Number(r.max))) r.max = 50;
    r.cents = Math.round(Number(r.cents));
    r.max = Math.max(0, Math.round(Number(r.max)));
  });

  return rates;
}

function _getIntProp(name, fallback) {
  const props = PropertiesService.getScriptProperties();
  const v = props.getProperty(name);
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? n : fallback;
}

function _sanitizeBasket(basket, rateByKey) {
  const arr = Array.isArray(basket) ? basket : [];
  const out = [];

  for (const item of arr) {
    const key = String(item && item.key || '').trim();
    if (!key || !rateByKey.has(key)) continue;

    let qty = Number(item.qty);
    if (!Number.isFinite(qty)) continue;
    qty = Math.floor(qty);
    if (qty <= 0) continue;

    // Don't allow insane quantities typed in
    const r = rateByKey.get(key);
    const cap = Math.max(1, Math.min(r.max || 200, 500));
    qty = Math.min(qty, cap);

    out.push({ key, qty });
  }

  // Consolidate duplicates
  const merged = new Map();
  for (const it of out) merged.set(it.key, (merged.get(it.key) || 0) + it.qty);

  return Array.from(merged.entries()).map(([key, qty]) => ({ key, qty }));
}

function _subtotalCents(basket, rateByKey) {
  let sum = 0;
  for (const it of basket) {
    const r = rateByKey.get(it.key);
    sum += (r.cents * it.qty);
  }
  return sum;
}

/**
 * Suggest combos to reach remainingCents within +/- toleranceCents.
 * Returns array of combos:
 *  [{ items:[{key,label,unit,qty}], scoreHint:"Best fit" }, ...]
 */
function _suggestCombos(opts) {
  const {
    remainingCents,
    toleranceCents,
    rates,
    basket,
    maxSuggestions,
    maxLinesPerCombo,
    maxNodes
  } = opts;

  // Build a candidate list of tasks and how many more can be added (cap minus already done)
  const already = new Map((basket || []).map(b => [b.key, b.qty]));
  const candidates = [];

  for (const r of rates) {
    const used = already.get(r.key) || 0;
    const left = Math.max(0, (r.max || 0) - used);
    if (left <= 0) continue;
    if (r.cents <= 0) continue;

    candidates.push({
      key: r.key,
      label: r.label,
      unit: r.unit,
      cents: r.cents,
      maxAdd: Math.min(left, r.max || left)
    });
  }

  // Sort by higher value first, but add some variety by shuffling mid-range tasks
  candidates.sort((a, b) => {
    // Keep very high and very low values in order
    if (a.cents >= 2000 || b.cents >= 2000) return b.cents - a.cents;
    if (a.cents <= 300 || b.cents <= 300) return b.cents - a.cents;
    // For mid-range, add controlled randomness
    const aScore = a.cents + (Math.random() * 500 - 250);
    const bScore = b.cents + (Math.random() * 500 - 250);
    return bScore - aScore;
  });

  const target = remainingCents;
  const tol = toleranceCents;

  const results = [];
  let nodes = 0;

  // Quick exit if nothing can be suggested
  if (candidates.length === 0) return results;

  // DFS with pruning, depth-limited by number of task types used (lines)
  function dfs(i, linesUsed, currentSum, chosen) {
    nodes++;
    if (nodes > maxNodes) return;

    const diff = target - currentSum;

    // If within tolerance (including overshoot within tol), record
    if (Math.abs(diff) <= tol) {
      results.push(_formatCombo(chosen, candidates, diff));
      return;
    }

    // If we overshot beyond tolerance, stop
    if (diff < -tol) return;

    // If no more candidates or too many lines, stop
    if (i >= candidates.length) return;
    if (linesUsed >= maxLinesPerCombo) return;

    // Upper bound pruning: even adding max of remaining candidates can't reach target
    let maxPossible = currentSum;
    for (let k = i; k < candidates.length; k++) {
      maxPossible += candidates[k].cents * candidates[k].maxAdd;
      if (maxPossible >= target - tol) break;
    }
    if (maxPossible < target - tol) return;

    const c = candidates[i];

    // Choose qty for this candidate: try high to low near what we need
    const need = target - currentSum;
    const ideal = Math.floor(need / c.cents);
    const startQty = Math.min(c.maxAdd, Math.max(0, ideal + 2)); // a little wiggle
    const endQty = Math.max(0, Math.min(c.maxAdd, ideal - 2));

    // Try quantities in a focused band first, then fall back to 0
    const tried = new Set();

    function tryQty(q) {
      if (tried.has(q)) return;
      tried.add(q);

      if (q === 0) {
        dfs(i + 1, linesUsed, currentSum, chosen);
        return;
      }
      const nextChosen = chosen.concat([{ idx: i, qty: q }]);
      dfs(i + 1, linesUsed + 1, currentSum + q * c.cents, nextChosen);
    }

    // Focused band around ideal
    for (let q = startQty; q >= endQty; q--) tryQty(q);

    // Also try a couple small quantities (sometimes best combos are mixed)
    tryQty(1);
    tryQty(2);

    // And the option to skip this task type
    tryQty(0);
  }

  dfs(0, 0, 0, []);

  // Deduplicate combos (same keys+qty)
  const uniq = new Map();
  for (const r of results) {
    const sig = r.items.map(it => `${it.key}:${it.qty}`).sort().join('|');
    if (!uniq.has(sig)) uniq.set(sig, r);
  }

  // Rank: closest to target first, then fewer lines, then fewer total units
  const ranked = Array.from(uniq.values()).sort((a, b) => {
    if (a._absDiff !== b._absDiff) return a._absDiff - b._absDiff;
    if (a._lines !== b._lines) return a._lines - b._lines;
    return a._units - b._units;
  });

  // Apply diversity filter to ensure variety in suggestions
  const diverse = _diversifyResults(ranked, maxSuggestions);

  // Strip private fields and cap output
  return diverse.map(x => ({
    scoreHint: x.scoreHint,
    items: x.items
  }));
}

function _formatCombo(chosen, candidates, diff) {
  const items = chosen.map(ch => {
    const c = candidates[ch.idx];
    return { key: c.key, label: c.label, unit: c.unit, qty: ch.qty };
  });

  const abs = Math.abs(diff);
  const lines = items.length;
  const units = items.reduce((s, it) => s + it.qty, 0);

  let hint = 'good-fit';
  if (diff === 0) hint = 'exact-match';
  else if (diff > 0) hint = 'slightly-under';
  else if (diff < 0) hint = 'slightly-over';

  return {
    scoreHint: hint,
    items,
    _absDiff: abs,
    _lines: lines,
    _units: units
  };
}

/**
 * Filter results to ensure variety - no two suggestions should be too similar.
 * Prioritizes diverse task combinations over minor quantity variations.
 */
function _diversifyResults(results, limit) {
  if (results.length <= limit) return results;
  
  const selected = [];
  const taskUsageCount = new Map(); // Track how often each task appears across selections
  
  for (const combo of results) {
    if (selected.length >= limit) break;
    
    // Calculate diversity score based on task overlap and usage frequency
    let diversityScore = 0;
    let overlapPenalty = 0;
    
    for (const item of combo.items) {
      // Penalize tasks that have been used frequently across selections
      const usageCount = taskUsageCount.get(item.key) || 0;
      overlapPenalty += usageCount * 10; // Heavy penalty for repeated tasks
    }
    
    // Check similarity with already-selected combos
    for (const prevCombo of selected) {
      const prevKeys = prevCombo.items.map(it => it.key);
      const currentKeys = combo.items.map(it => it.key);
      
      // Count shared tasks
      const sharedTasks = currentKeys.filter(k => prevKeys.includes(k)).length;
      const totalUniqueTasks = new Set([...prevKeys, ...currentKeys]).size;
      
      // Heavy penalty for shared tasks
      overlapPenalty += sharedTasks * 15;
      
      // Diversity bonus for completely different task sets
      if (sharedTasks === 0) {
        diversityScore += 20;
      } else {
        // Similarity ratio (lower is more similar, higher penalty)
        const similarity = sharedTasks / totalUniqueTasks;
        overlapPenalty += Math.floor(similarity * 25);
      }
    }
    
    // Bonus for variety in combo size (different number of tasks)
    const existingSizes = selected.map(s => s.items.length);
    if (!existingSizes.includes(combo.items.length)) {
      diversityScore += 10;
    }
    
    // Net score (higher is more diverse)
    const netScore = diversityScore - overlapPenalty;
    
    // For first 2 selections, prioritize best fit
    // After that, heavily favor diversity
    const shouldAdd = selected.length < 2 || netScore > -20;
    
    if (shouldAdd) {
      selected.push(combo);
      // Track task usage
      for (const item of combo.items) {
        taskUsageCount.set(item.key, (taskUsageCount.get(item.key) || 0) + 1);
      }
    }
  }
  
  // If we need more options, add remaining results sorted by how different they are
  if (selected.length < limit) {
    const remaining = results.filter(r => !selected.includes(r));
    
    // Sort remaining by diversity - prefer combos with tasks not yet used
    remaining.sort((a, b) => {
      const aUnusedTasks = a.items.filter(it => (taskUsageCount.get(it.key) || 0) === 0).length;
      const bUnusedTasks = b.items.filter(it => (taskUsageCount.get(it.key) || 0) === 0).length;
      return bUnusedTasks - aUnusedTasks;
    });
    
    for (const combo of remaining) {
      if (selected.length >= limit) break;
      selected.push(combo);
    }
  }
  
  return selected;
}
