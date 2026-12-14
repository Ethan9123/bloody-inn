// Run the actual rule engine in isolation. Timers are queued so tests can inspect each step.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const script = new vm.Script(fs.readFileSync(require.resolve('../script.js'), 'utf8'), { filename: 'script.js' });

function node() {
    const noop = () => {};
    return {
        classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
        style: {}, dataset: {}, children: [], innerHTML: '', innerText: '', textContent: '',
        appendChild: noop, removeChild: noop, insertAdjacentHTML: noop, append: noop, prepend: noop,
        remove: noop, querySelector: () => null, querySelectorAll: () => [], addEventListener: noop,
        removeEventListener: noop, setAttribute: noop, getAttribute: () => null, click: noop, focus: noop,
        cloneNode: node, getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0 })
    };
}

function run(test) {
    const nodes = new Map(), timers = [];
    const context = vm.createContext({
        console, assert, timers, setTimeout: fn => timers.push(fn), clearTimeout() {},
        requestAnimationFrame: fn => timers.push(fn), cancelAnimationFrame() {},
        localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
        document: Object.assign(node(), {
            getElementById(id) {
                if (!nodes.has(id)) nodes.set(id, node());
                return nodes.get(id);
            },
            querySelector: node, createElement: node, createElementNS: node, body: node(), documentElement: node()
        }),
        location: { search: '', href: '' }, navigator: { userAgent: 'node' },
        confirm: () => true, alert() {}, lucide: { createIcons() {} }
    });
    context.window = context;
    script.runInContext(context);
    return vm.runInContext(`
        renderUI = logMessage = playEffect = playSound = showBanner = refreshIcons = () => {};
        uncleSay = uncleReact = aiThink = updateHeaderStatus = confettiRain = () => {};
        expansionOptions.sound = false;
        ${test}
    `, context, { timeout: 5000 });
}

module.exports = { run };
