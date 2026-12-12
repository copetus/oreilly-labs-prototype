// Open viewers are separate from the files available in Explorer.
export function createEditorTabs(files, saved = {}) {
  const exists = name => typeof name === 'string' && Object.hasOwn(files, name);
  const openFiles = [...new Set((Array.isArray(saved.openFiles) ? saved.openFiles : Object.keys(files)).filter(exists))];
  let active = openFiles.includes(saved.active) ? saved.active : openFiles[0] || null;
  return {
    openFiles,
    get active() { return active; },
    open(name) {
      if (!exists(name)) return active;
      if (!openFiles.includes(name)) openFiles.push(name);
      active = name;
      return active;
    },
    close(name) {
      const index = openFiles.indexOf(name);
      if (index < 0) return active;
      openFiles.splice(index, 1);
      if (active === name) active = openFiles[Math.min(index, openFiles.length - 1)] || null;
      return active;
    }
  };
}
