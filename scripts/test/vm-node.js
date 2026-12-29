// Boots the Real Linux VM in Node (v86 from devDependencies) and runs scripts through the control channel.
// Used by the graded-lab and workbench tests. Needs the files from npm run vm in desktop/app/vm/.
const fs = require('fs'), path = require('path');
const VM = path.join(__dirname, '..', '..', 'desktop', 'app', 'vm');
exports.available = () => fs.existsSync(path.join(VM, 'bzimage'));
exports.boot = async () => {
  const { V86 } = await import(require.resolve('v86/build/libv86.mjs'));
  const buf = f => { const b = fs.readFileSync(path.join(VM, f)); return { buffer: b.buffer.slice(b.byteOffset, b.byteOffset + b.length) }; };
  const emu = new V86({ wasm_path: require.resolve('v86/build/v86.wasm'), memory_size: 192 * 1024 * 1024, vga_memory_size: 2 * 1024 * 1024,
    bios: buf('seabios.bin'), vga_bios: buf('vgabios.bin'), bzimage: buf('bzimage'), initrd: buf('initrd.img'),
    cmdline: 'console=ttyS0 quiet loglevel=3 tsc=reliable mitigations=off random.trust_cpu=on', autostart: true, disable_keyboard: true, disable_mouse: true, uart1: true });
  let c1 = '', seq = 0; const waits = new Map(); let ready;
  const readyP = new Promise(r => ready = r);
  emu.add_listener('serial1-output-byte', b => { c1 += String.fromCharCode(b);
    if (c1.includes('@@LPQ 0 READY')) { ready(); }
    let m; while ((m = c1.match(/@@LPQ (\d+) BEGIN\n([A-Za-z0-9+/=]*)\n@@LPQ \1 END (\d+)\n/))) {
      c1 = c1.slice(m.index + m[0].length); const w = waits.get(+m[1]); if (w) { waits.delete(+m[1]); w({ out: Buffer.from(m[2], 'base64').toString(), rc: +m[3] }); } } });
  const t = setTimeout(() => { throw new Error('VM did not start in time'); }, 180000);
  await readyP; clearTimeout(t);
  const run = (cmd) => new Promise(res => { const id = ++seq; waits.set(id, res); emu.serial_send_bytes(1, Buffer.from(id + ' ' + Buffer.from(cmd).toString('base64') + '\n')); });
  return { run, destroy: () => emu.destroy() };
};
