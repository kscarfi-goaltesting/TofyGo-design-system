import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import { decode, type Picture } from './picture.ts';

export const app = 'com.tofygo.designsystem';

/** Açık olan emülatör ya da simülatör. */
export interface Device {
  /** Saat, pil ve bildirim sabitlenir: iki görüntü yalnızca ekran değişince ayrışır. */
  prepare(port: string): void;
  /** Uygulamayı baştan, bu adresle açar: `tour?part=1/3`. */
  open(address: string): void;
  /** Ekranın ham görüntüsü. */
  shot(): Buffer;
  read(shot: Buffer): Picture;
  /** Uygulamanın önünde duran başka pencerenin adı, yoksa `null`. Başka bir uygulamanın "yanıt vermiyor" kutusuysa onu kapatır. */
  cover(): string | null;
  /** Son çökmenin günlüğü. */
  crash(): string;
}

const run = (command: string, ...args: string[]) => execFileSync(command, args, { maxBuffer: 2 ** 28, stdio: ['ignore', 'pipe', 'pipe'] });
const adb = (...args: string[]) => run('adb', ...args);
const shell = (line: string) => adb('shell', line).toString();
const simctl = (...args: string[]) => run('xcrun', 'simctl', ...args);

const android: Device = {
  prepare(port) {
    adb('reverse', `tcp:${port}`, `tcp:${port}`);
    shell('settings put global sysui_demo_allowed 1');
    // Sistem bu izni geç okuyabilir, o ana kadarki komutlar boşa gider: ikinci geçiş hepsini yerine koyar.
    const commands = ['enter', 'clock -e hhmm 0941', 'battery -e level 100 -e plugged false', 'notifications -e visible false'];
    for (const command of [...commands, ...commands]) shell(`am broadcast -a com.android.systemui.demo -e command ${command}`);
  },
  open(address) {
    adb('logcat', '-c');
    shell(`am force-stop ${app}`);
    shell(`am start -W -a android.intent.action.VIEW -d 'tofygo://${address}' ${app}`);
  },
  shot: () => adb('exec-out', 'screencap'),
  // İlk 16 bayt boy, en, renk düzeni ve renk uzayı; gerisi piksel.
  read: (shot) => ({ width: shot.readUInt32LE(0), height: shot.readUInt32LE(4), data: shot.subarray(16) }),
  cover() {
    // `mCurrentFocus=Window{8d1c0f7 u0 com.tofygo.designsystem/….MainActivity}`
    const front = /mCurrentFocus=(?:Window\{\w+ u\d+ )?([^}\n]*)/.exec(shell('dumpsys window displays'))?.[1]?.trim() ?? 'pencere yok';
    if (front.startsWith(app)) return null;
    const owner = /^Application (?:Not Responding|Error): ([\w.]+)/.exec(front)?.[1];
    if (owner && owner !== app) shell(`am force-stop ${owner}`);
    return front;
  },
  crash: () => shell('logcat -d -b crash -t 60') || shell("logcat -d -t 60 '*:E'"),
};

const reports = join(homedir(), 'Library/Logs/DiagnosticReports');
const picture = join(tmpdir(), 'tofy-tour.png');

const ios: Device = {
  prepare() {
    simctl('status_bar', 'booted', 'override', '--time', '9:41', '--batteryState', 'charged', '--batteryLevel', '100', '--wifiBars', '3', '--cellularBars', '4');
  },
  open: (address) => void simctl('launch', '--terminate-running-process', 'booted', app, '-tofy', address),
  shot() {
    simctl('io', 'booted', 'screenshot', '--type=png', picture);
    return readFileSync(picture);
  },
  read: decode,
  // Simülatör öndeki pencereyi söylemez.
  cover: () => null,
  crash() {
    const names = existsSync(reports) ? readdirSync(reports).filter((name) => name.startsWith('TofyGo') && name.endsWith('.ips')) : [];
    const last = names.map((name) => join(reports, name)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)[0];
    if (!last) return 'Çökme raporu yok';
    // İlk satır özet, gerisi raporun kendisi.
    const text = readFileSync(last, 'utf8');
    const { exception, asi, lastExceptionBacktrace, threads = [], faultingThread = 0 } = JSON.parse(text.slice(text.indexOf('\n')));
    const frames: { symbol?: string }[] = lastExceptionBacktrace ?? threads[faultingThread]?.frames ?? [];
    return [JSON.stringify(exception), JSON.stringify(asi), ...frames.slice(0, 20).map(({ symbol }) => symbol ?? '?')].join('\n');
  },
};

export const devices = { android, ios };
export type Platform = keyof typeof devices;
