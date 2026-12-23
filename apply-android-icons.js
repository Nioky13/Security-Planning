const fs = require('fs');
const path = require('path');

const srcRes = path.join(__dirname, '..', 'android-res');
const dstRes = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');

if (!fs.existsSync(dstRes)) {
  console.error('Dossier android/app/src/main/res introuvable. Lancez d abord npx cap add android.');
  process.exit(1);
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

copyDir(srcRes, dstRes);

// Ensure dark navy status bar & background in styles.xml
const stylesPath = path.join(dstRes, 'values', 'styles.xml');
if (fs.existsSync(stylesPath)) {
  let xml = fs.readFileSync(stylesPath, 'utf8');
  if (!xml.includes('android:statusBarColor')) {
    xml = xml.replace(
      '<item name="colorPrimaryDark">@color/colorPrimaryDark</item>',
      '<item name="colorPrimaryDark">#071120</item>
        <item name="android:statusBarColor">#071120</item>
        <item name="android:navigationBarColor">#071120</item>'
    );
    fs.writeFileSync(stylesPath, xml, 'utf8');
  }
}


// Ensure WhatsApp intent visibility on Android 11+ (API 30+)
const manifestPath = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let mf = fs.readFileSync(manifestPath, 'utf8');
  if (!mf.includes('com.whatsapp')) {
    const queriesXml = `    <queries>\n        <package android:name="com.whatsapp" />\n        <package android:name="com.whatsapp.w4b" />\n    </queries>\n`;
    mf = mf.replace('<application', queriesXml + '    <application');
    fs.writeFileSync(manifestPath, mf, 'utf8');
  }
}

console.log('Logo SECURITY, Splash Screen et intents WhatsApp appliques dans Android.');
