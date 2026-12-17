import test from 'node:test';
import assert from 'node:assert/strict';
import {creationArgs, supportsManagedLifecycle} from '../repository-init.mjs';
test('private GitHub creation is default and preserves scaffold arguments',()=>{
 assert.deepEqual(creationArgs(['fixture','--with-cli']),['fixture','--with-cli','--managed-lifecycle','--github']);
 assert.deepEqual(creationArgs(['fixture','--github']),['fixture','--github','--managed-lifecycle']);
});
test('offline is explicit and never requests GitHub',()=>{
 assert.deepEqual(creationArgs(['fixture','--local-only','--no-install']),['fixture','--no-install','--managed-lifecycle']);
});
test('public requires explicit selection; incompatible visibility flags fail',()=>{
 assert.deepEqual(creationArgs(['fixture','--public']),['fixture','--public','--managed-lifecycle','--github']);
 assert.throws(()=>creationArgs(['fixture','--local-only','--public']),/cannot be combined/);
 assert.throws(()=>creationArgs(['fixture','--local-only','--github']),/cannot be combined/);
});
test('help and empty input do not initiate provisioning',()=>{
 assert.deepEqual(creationArgs(['--help']),['--help']);
 assert.deepEqual(creationArgs([]),[]);
});

test('older Core cannot silently ignore required lifecycle intent', () => {
 assert.equal(supportsManagedLifecycle('  --with-cli Generate CLI command handler'), false);
 assert.equal(supportsManagedLifecycle('  --managed-lifecycle Require complete SSSS, Project Manager and quality provisioning, even with --no-install'), true);
});
