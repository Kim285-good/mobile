const fs = require('fs');
const archiver = require('archiver');
const path = require('path');

// Create a file to stream archive data to
const output = fs.createWriteStream('todo-app-source.zip');
const archive = archiver('zip', {
  zlib: { level: 9 } // Sets the compression level
});

// Listen for all archive data to be written
output.on('close', function() {
  console.log('Archive created successfully!');
  console.log(archive.pointer() + ' total bytes');
});

// Good practice to catch warnings (ie stat failures and other non-blocking errors)
archive.on('warning', function(err) {
  if (err.code === 'ENOENT') {
    console.warn(err);
  } else {
    throw err;
  }
});

// Good practice to catch this error explicitly
archive.on('error', function(err) {
  throw err;
});

// Pipe archive data to the file
archive.pipe(output);

// Add files and directories, excluding certain folders
const excludeDirs = ['node_modules', '.git', '.expo', '.bolt', 'dist', 'build'];
const excludeFiles = ['.log', '.zip', 'create-archive.js'];

function shouldExclude(filePath) {
  const relativePath = path.relative('.', filePath);
  
  // Check if it's in an excluded directory
  for (const dir of excludeDirs) {
    if (relativePath.startsWith(dir + '/') || relativePath === dir) {
      return true;
    }
  }
  
  // Check if it matches excluded file patterns
  for (const pattern of excludeFiles) {
    if (relativePath.endsWith(pattern)) {
      return true;
    }
  }
  
  return false;
}

// Add all files recursively, excluding specified directories and files
archive.glob('**/*', {
  ignore: excludeDirs.map(dir => `${dir}/**`).concat(excludeFiles.map(file => `**/*${file}`))
});

// Finalize the archive
archive.finalize();