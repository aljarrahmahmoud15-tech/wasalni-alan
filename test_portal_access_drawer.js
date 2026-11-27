const assert = require('assert');
const fs = require('fs');

const source = fs.readFileSync('./public/join.html', 'utf8');
assert.ok(source.includes('id="accessBackdrop"'), 'private access drawer exists');
assert.ok(source.includes('id="joinBtn"'), 'yellow entry button exists');
assert.ok(!source.includes('href="/captain/register"'), 'legacy captain registration link is removed');
assert.ok(!source.includes('href="/captain?mode=login"'), 'legacy captain login link is removed');
assert.ok(source.includes('https://files.manuscdn.com/user_upload_by_module/session_file/310519663902728451/VMbQBpUvsszdBrhM.apk'), 'official Android APK link exists');
assert.ok(source.includes('تسوية حجوزات القروب'), 'Android route explains group settlement');
assert.ok(source.includes('href="./support.html"'), 'rider/support link exists');
assert.ok(source.includes('id="network-info"'), 'network information anchor exists');
assert.ok(source.includes('document.addEventListener(\'keydown\''), 'escape closes the drawer');
assert.ok(source.includes("document.body.style.overflow='hidden'"), 'drawer locks background scroll');
console.log('portal access drawer guardrails verified');
