// Preload fix for Windows EISDIR issue
const fs = require('fs');
const Module = require('module');

// Override fs.readlink and fs.readlinkSync before any other module loads
const originalReadlink = fs.readlink;
const originalReadlinkSync = fs.readlinkSync;

fs.readlink = function(path, ...args) {
  // Find the callback
  let callback;
  let options;
  
  if (typeof args[0] === 'function') {
    callback = args[0];
  } else if (typeof args[1] === 'function') {
    options = args[0];
    callback = args[1];
  }
  
  // On Windows, if trying to readlink a .ts/.tsx/.js/.jsx file, return EINVAL
  if (process.platform === 'win32' && typeof path === 'string' && 
      /\.(ts|tsx|js|jsx)$/.test(path)) {
    if (callback) {
      process.nextTick(() => {
        const err = new Error(`EINVAL: invalid argument, readlink '${path}'`);
        err.code = 'EINVAL';
        err.errno = -4071;
        err.syscall = 'readlink';
        err.path = path;
        callback(err);
      });
      return;
    }
  }
  
  return originalReadlink.apply(fs, arguments);
};

fs.readlinkSync = function(path, options) {
  // On Windows, if trying to readlink a .ts/.tsx/.js/.jsx file, throw EINVAL
  if (process.platform === 'win32' && typeof path === 'string' && 
      /\.(ts|tsx|js|jsx)$/.test(path)) {
    const err = new Error(`EINVAL: invalid argument, readlink '${path}'`);
    err.code = 'EINVAL';
    err.errno = -4071;
    err.syscall = 'readlink';
    err.path = path;
    throw err;
  }
  
  return originalReadlinkSync.call(fs, path, options);
};

// Also intercept graceful-fs if it gets loaded
const originalRequire = Module.prototype.require;
Module.prototype.require = function(id) {
  const module = originalRequire.apply(this, arguments);
  
  if (id === 'graceful-fs') {
    // Apply same patches to graceful-fs
    if (module.readlink && !module._patched) {
      module._patched = true;
      const gfsOriginalReadlink = module.readlink;
      const gfsOriginalReadlinkSync = module.readlinkSync;
      
      module.readlink = fs.readlink;
      module.readlinkSync = fs.readlinkSync;
    }
  }
  
  return module;
};

console.log('[preload-fix] Windows readlink fix applied');