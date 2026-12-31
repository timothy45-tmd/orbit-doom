import { getCachedSettings } from './settingsCache.js';
import { updateSetting } from '../database/config.js';

const BW_HOSTING_PREFIX = 'bwhost';

export async function isBwHosting() {
    const settings = await getCachedSettings();
    if (settings?.hostplatform === 'bwhosting') return true;

    const marker = (process.env.BWHOSTING || '').toLowerCase().trim();
    const appName = (process.env.HEROKU_APP_NAME || '').toLowerCase();
    const detected = marker === '1' || marker === 'true' || appName.startsWith(BW_HOSTING_PREFIX);

    if (detected) {
        try { await updateSetting('hostplatform', 'hosting'); } catch {}
        return true;
    }

    return false;
}

export async function detectHostingPlatform(fallbackLabel) {
    const hosted = await isBwHosting();
    return hosted ? 'Hosting 🟣' : fallbackLabel;
}
