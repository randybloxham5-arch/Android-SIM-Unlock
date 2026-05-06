import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1>Android SIM Unlock Bypass for Google Pixel Devices</h1>
        
        <div className={styles.important}>
          <h3>Important</h3>
          <p>This method is <strong>Pixel-specific</strong>.</p>
          <p>It is <strong>not a general SIM unlock method</strong> for all Android devices.</p>
        </div>

        <div className={styles.warning}>
          <h3>Warning</h3>
          <p>This method does <strong>not</strong> unlock the bootloader.</p>
          <p>It does <strong>not</strong> bypass OEM unlocking restrictions.</p>
          <p>It does <strong>not</strong> make Verizon Pixel devices bootloader-unlockable if OEM unlocking is blocked.</p>
        </div>

        <section>
          <h2>Compatibility</h2>
          <p>This method targets the Pixel Device Setup package:</p>
          <code className={styles.code}>com.google.android.apps.work.oobconfig</code>
          <p>It has been tested or reported on some Pixel models, including:</p>
          <ul>
            <li>Pixel 9</li>
            <li>Pixel 8</li>
            <li>Pixel 5</li>
          </ul>
          <p>Other Pixel models may or may not work.</p>
          <p><strong>Non-Pixel devices are generally unsupported.</strong></p>
        </section>

        <section>
          <h2>What this method does</h2>
          <p>This method attempts to prevent the Pixel <strong>Device Setup</strong> app from restoring or enforcing certain SIM/carrier-lock behavior.</p>
          <p>It works by restricting Device Setup with Android settings and ADB appops.</p>
        </section>

        <section>
          <h2>Requirements</h2>
          <ul>
            <li>A potentially compatible Google Pixel device</li>
            <li>A physical SIM card</li>
            <li>A computer with ADB installed</li>
            <li>USB debugging enabled</li>
          </ul>
          <p>Physical SIMs are more commonly reported to work. <strong>eSIM support is uncertain.</strong></p>
        </section>

        <section>
          <h2>Steps</h2>
          
          <h3>1. Set up the phone offline</h3>
          <ol>
            <li>Remove the SIM card.</li>
            <li>Factory reset the phone.</li>
            <li>Complete setup without Wi-Fi.</li>
            <li>Do not insert the SIM yet.</li>
            <li>Avoid adding a Google account during initial setup if possible.</li>
          </ol>

          <h3>2. Restrict Device Setup</h3>
          <ol>
            <li>Open <strong>Settings</strong>.</li>
            <li>Go to <strong>Apps</strong>.</li>
            <li>Tap <strong>See all apps</strong>.</li>
            <li>Tap the three-dot menu.</li>
            <li>Enable <strong>Show system</strong>.</li>
            <li>Open <strong>Device Setup</strong>.</li>
            <li>Open <strong>Mobile data & Wi-Fi</strong>, <strong>Wi-Fi data usage</strong>, or <strong>Mobile data usage</strong>.</li>
            <li>Disable <strong>Background data</strong>.</li>
            <li>Set <strong>App battery usage</strong> to <strong>Restricted</strong> if available.</li>
          </ol>

          <h3>3. Run the ADB commands</h3>
          <p>Enable Developer options and USB debugging, then connect the phone to your computer.</p>
          <p>Run these commands:</p>
          <pre className={styles.codeBlock}>
{`adb shell cmd appops set com.google.android.apps.work.oobconfig WAKE_LOCK deny
adb shell cmd appops set com.google.android.apps.work.oobconfig RUN_IN_BACKGROUND deny
adb shell cmd appops set com.google.android.apps.work.oobconfig RUN_ANY_IN_BACKGROUND deny
adb shell cmd appops set com.google.android.apps.work.oobconfig START_FOREGROUND deny
adb shell cmd appops set com.google.android.apps.work.oobconfig ACCESS_RESTRICTED_SETTINGS deny`}
          </pre>
          <p>Insert the physical SIM card and check whether mobile service works.</p>
        </section>

        <section>
          <h2>Helper scripts</h2>
          <p>This repository includes Windows helper scripts for convenience.</p>
          <ul>
            <li><code>install-adb.bat</code> downloads and extracts Android platform tools.</li>
            <li><code>run.bat</code> runs the ADB appops commands listed above.</li>
          </ul>
          <p>You can also run the ADB commands manually on Windows, macOS, or Linux if you already have ADB installed.</p>
        </section>

        <footer className={styles.footer}>
          <p>For more information, visit the <a href="https://github.com/randybloxham5-arch/Android-SIM-Unlock" target="_blank" rel="noopener noreferrer">GitHub repository</a></p>
        </footer>
      </div>
    </main>
  );
}
