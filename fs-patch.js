// Comprehensive fs patch for Windows EISDIR issue
const Module = require('module');
const path = require('path');

// Store original require to avoid infinite loops
const originalRequire = Module.prototype.require;

// Track if we've already patched fs
let fsPatched = false;

// Patch require to intercept fs module loading
Module.prototype.require = function(id) {
  const module = originalRequire.apply(this, arguments);
  
  // Patch fs and graceful-fs (used by webpack)
  if ((id === 'fs' || id === 'graceful-fs' || id === 'node:fs') && !fsPatched) {
    fsPatched = true;
    
    // Store originals
    const originalReadlink = module.readlink;
    const originalReadlinkSync = module.readlinkSync;
    
    // Patch readlink
    module.readlink = function(filePath, ...args) {
      const callback = typeof args[args.length - 1] === 'function' ? args[args.length - 1] : undefined;
      
      if (!callback) {
        return originalReadlink.call(this, filePath, ...args);
      }
      
      // For Windows TypeScript/TSX files
      if (process.platform === 'win32' && typeof filePath === 'string' && 
          (filePath.endsWith('.ts') || filePath.endsWith('.tsx') || filePath.endsWith('.js') || filePath.endsWith('.jsx'))) {
        
        // Immediately return EINVAL for non-symlink files
        setImmediate(() => {
          const error = new Error('EINVAL: invalid argument');
          error.code = 'EINVAL';
          error.errno = -4071;
          error.syscall = 'readlink';
          error.path = filePath;
          callback(error);
        });
        return;
      }
      
      return originalReadlink.call(this, filePath, ...args);
    };
    
    // Patch readlinkSync
    module.readlinkSync = function(filePath, ...args) {
      if (process.platform === 'win32' && typeof filePath === 'string' && 
          (filePath.endsWith('.ts') || filePath.endsWith('.tsx') || filePath.endsWith('.js') || filePath.endsWith('.jsx'))) {
        
        const error = new Error('EINVAL: invalid argument');
        error.code = 'EINVAL';
        error.errno = -4071;
        error.syscall = 'readlink';
        error.path = filePath;
        throw error;
      }
      
      return originalReadlinkSync.call(this, filePath, ...args);
    };
    
    // Also patch promises version if it exists
    if (module.promises && module.promises.readlink) {
      const originalPromiseReadlink = module.promises.readlink;
      
      module.promises.readlink = async function(filePath, ...args) {
        if (process.platform === 'win32' && typeof filePath === 'string' && 
            (filePath.endsWith('.ts') || filePath.endsWith('.tsx') || filePath.endsWith('.js') || filePath.endsWith('.jsx'))) {
          
          const error = new Error('EINVAL: invalid argument');
          error.code = 'EINVAL';
          error.errno = -4071;
          error.syscall = 'readlink';
          error.path = filePath;
          throw error;
        }
        
        return originalPromiseReadlink.call(this, filePath, ...args);
      };
    }
  }
  
  return module;
};

// Also patch the already loaded fs module
const fs = require('fs');
if (!fs._windowsPatched) {
  fs._windowsPatched = true;
  
  const originalReadlink = fs.readlink;
  const originalReadlinkSync = fs.readlinkSync;
  
  fs.readlink = function(filePath, ...args) {
    const callback = typeof args[args.length - 1] === 'function' ? args[args.length - 1] : undefined;
    
    if (!callback) {
      return originalReadlink.call(this, filePath, ...args);
    }
    
    if (process.platform === 'win32' && typeof filePath === 'string' && 
        (filePath.endsWith('.ts') || filePath.endsWith('.tsx') || filePath.endsWith('.js') || filePath.endsWith('.jsx'))) {
      
      setImmediate(() => {
        const error = new Error('EINVAL: invalid argument');
        error.code = 'EINVAL';
        error.errno = -4071;
        error.syscall = 'readlink';
        error.path = filePath;
        callback(error);
      });
      return;
    }
    
    return originalReadlink.call(this, filePath, ...args);
  };
  
  fs.readlinkSync = function(filePath, ...args) {
    if (process.platform === 'win32' && typeof filePath === 'string' && 
        (filePath.endsWith('.ts') || filePath.endsWith('.tsx') || filePath.endsWith('.js') || filePath.endsWith('.jsx'))) {
      
      const error = new Error('EINVAL: invalid argument');
      error.code = 'EINVAL';
      error.errno = -4071;
      error.syscall = 'readlink';
      error.path = filePath;
      throw error;
    }
    
    return originalReadlinkSync.call(this, filePath, ...args);
  };
  
  if (fs.promises && fs.promises.readlink) {
    const originalPromiseReadlink = fs.promises.readlink;
    
    fs.promises.readlink = async function(filePath, ...args) {
      if (process.platform === 'win32' && typeof filePath === 'string' && 
          (filePath.endsWith('.ts') || filePath.endsWith('.tsx') || filePath.endsWith('.js') || filePath.endsWith('.jsx'))) {
        
        const error = new Error('EINVAL: invalid argument');
        error.code = 'EINVAL';
        error.errno = -4071;
        error.syscall = 'readlink';
        error.path = filePath;
        throw error;
      }
      
      return originalPromiseReadlink.call(this, filePath, ...args);
    };
  }
}

console.log('[fs-patch] Comprehensive Windows EISDIR fix applied');