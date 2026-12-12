import test from 'node:test';
import assert from 'node:assert/strict';
import {creationArgs} from '../repository-init.mjs';
test('private GitHub creation is default and preserves scaffold arguments',()=>{
 assert.deepEqual(creationArgs(['fixture','--with-cli']),['fixture','--with-cli','--github']);
 assert.deepEqual(creationArgs(['fixture','--github']),['fixture','--github']);
});
test('offline is explicit and never requests GitHub',()=>{
 assert.deepEqual(creationArgs(['fixture','--local-only','--no-install']),['fixture','--no-install']);
});
test('public requires explicit selection; incompatible visibility flags fail',()=>{
 assert.deepEqual(creationArgs(['fixture','--public']),['fixture','--public','--github']);
 assert.throws(()=>creationArgs(['fixture','--local-only','--public']),/cannot be combined/);
 assert.throws(()=>creationArgs(['fixture','--local-only','--github']),/cannot be combined/);
});
test('help and empty input do not initiate provisioning',()=>{
 assert.deepEqual(creationArgs(['--help']),['--help']);
 assert.deepEqual(creationArgs([]),[]);
});
