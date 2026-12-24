'use strict';

const { mkdirSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');
const { withDangerousMod } = require('expo/config-plugins');

/**
 * Tur, görüntüyü alan bilgisayarla `adb reverse` üstünden `http://localhost` ile konuşur.
 * Android yayın derlemesinde şifresiz trafiği kapatır; burada yalnızca bu tek ad açılır.
 */
module.exports = (config) =>
  withDangerousMod(config, [
    'android',
    (mod) => {
      const release = join(mod.modRequest.platformProjectRoot, 'app/src/release');
      mkdirSync(join(release, 'res/xml'), { recursive: true });
      writeFileSync(
        join(release, 'AndroidManifest.xml'),
        `<manifest xmlns:android="http://schemas.android.com/apk/res/android">
  <application android:networkSecurityConfig="@xml/localhost" />
</manifest>
`,
      );
      writeFileSync(
        join(release, 'res/xml/localhost.xml'),
        `<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
  <domain-config cleartextTrafficPermitted="true">
    <domain includeSubdomains="false">localhost</domain>
  </domain-config>
</network-security-config>
`,
      );
      return mod;
    },
  ]);
