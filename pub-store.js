// PUB drawing jobs, kept on this device (IndexedDB: room for the floor plan PDFs).
// One record per job number:
//   { no, address, created, updated,
//     state,      // floor plan work in progress (the phone app's state)
//     plan_done,  // floor plan finished
//     job_file,   // finished floor plan + schematic data (what step 2 reads)
//     sch,        // schematic details: { model, shape, title, addr, level, rooms }
//     sch_done }  // schematic finished (sheet downloaded)
const DB = 'ew_pub_jobs', ST = 'jobs';
let dbp = null;
function db() {
  if (!dbp) dbp = new Promise((res, rej) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => r.result.createObjectStore(ST, { keyPath: 'no' });
    r.onsuccess = () => { const d = r.result; d.onversionchange = () => { d.close(); dbp = null; }; res(d); }; r.onerror = () => rej(r.error);
  });
  return dbp;
}
const tx = async (mode, fn) => { const d = await db(); return new Promise((res, rej) => {
  const t = d.transaction(ST, mode), s = t.objectStore(ST), out = fn(s);
  t.oncomplete = () => res(out && 'result' in out ? out.result : undefined); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
}); };

export const getJob = no => tx('readonly', s => s.get(String(no)));
export const listJobs = async () => (await tx('readonly', s => s.getAll()) || []).sort((a, b) => (b.updated || '').localeCompare(a.updated || ''));
export const deleteJob = no => tx('readwrite', s => s.delete(String(no)));
export async function putJob(no, patch) {   // merge into the record
  no = String(no); const cur = (await getJob(no)) || { no, created: new Date().toISOString() };
  const rec = { ...cur, ...patch, no, updated: new Date().toISOString() };
  await tx('readwrite', s => s.put(rec)); return rec;
}
// floor level from an address like "12C MARSILING LANE #25-75 SINGAPORE 733012"
export const levelOf = addr => { const m = String(addr || '').match(/#\s*0*(\d+)\s*-/); return m ? +m[1] : null; };
// tell the tab shell (pub.html) something changed
export const notify = (what, no) => { try { if (parent !== window) parent.postMessage({ pub: what, no }, '*'); } catch (e) {} };
