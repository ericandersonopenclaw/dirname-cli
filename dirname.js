#!/usr/bin/env bun
const p = process.argv[2] || '.';
const parts = p.split('/');
parts.pop();
console.log(parts.join('/') || '/');
