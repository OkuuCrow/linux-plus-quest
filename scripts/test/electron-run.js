// Starts Electron with a test script, using xvfb-run when there is no display.
const C = require('./common'), { spawnSync } = require('child_process'), fs = require('fs');
module.exports = function run(script, env = {}, timeoutSec = 1500) {
  const el = C.findElectron();
  if (!el) { console.log('  SKIP: Electron not found (run npm ci in desktop/, or set ELECTRON=/path/to/electron)'); return null; }
  const useX = !process.env.DISPLAY && fs.existsSync('/usr/bin/xvfb-run');
  const cmd = useX ? 'xvfb-run' : el, args = useX ? ['-a', '-s', '-screen 0 1500x1100x24', el, '--no-sandbox', script] : ['--no-sandbox', script];
  const r = spawnSync(cmd, args, { env: { ...process.env, ...env }, encoding: 'utf8', timeout: timeoutSec * 1000, maxBuffer: 64 * 1024 * 1024 });
  return (r.stdout || '') + (r.stderr || '');
};
