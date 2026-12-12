// Plugin Manager owns creation intent; Core owns the scaffold and GitHub adapter.
export function creationArgs(args) {
  if (!args.length || args.includes('--help') || args.includes('-h')) return args.slice();
  const local = args.includes('--local-only');
  if (local && (args.includes('--github') || args.includes('--public'))) {
    throw new Error('--local-only cannot be combined with --github or --public');
  }
  if (local) return args.filter(arg => arg !== '--local-only');
  return args.includes('--github') ? args.slice() : [...args, '--github'];
}
