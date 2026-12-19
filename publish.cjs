const fs = require('node:fs');
process.env.SITE_URL = 'https://unai-zulaika.github.io';
require('./build.cjs');
const target = 'docs';
if (fs.existsSync(target) && !fs.existsSync(target+'/.nojekyll')) {
  throw Error('Refusing to overwrite an unmanaged docs directory');
}
fs.rmSync(target,{recursive:true,force:true});
fs.cpSync('dist',target,{recursive:true});
fs.writeFileSync(target+'/.nojekyll','');
