export const SALAWAT_CANONICAL_URL = 'https://mateenapp.tech/salawat';
export const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.devfalah.mtoonaltajweed';
export const APP_STORE_URL = 'https://apps.apple.com/us/app/id6801412747';
export const BAGHDAD_TIMEZONE = 'Asia/Baghdad';

export const STATUS_COPY = {
  active: {
    key: 'active',
    label: 'المبادرة متاحة الآن',
    tone: 'active'
  },
  inactive: {
    key: 'inactive',
    label: 'نلتقي بكم الخميس القادم',
    tone: 'inactive'
  },
  disabled: {
    key: 'disabled',
    label: 'المبادرة غير متاحة حاليًا',
    tone: 'disabled'
  }
};

/**
 * Evaluates whether the provided instant falls inside the recurring weekly window:
 * Thursday 16:00 through Saturday 00:00 (Asia/Baghdad time).
 */
export function getBaghdadScheduleState(now = new Date()) {
  try {
    const formatter = new Intl.DateTimeFormat('en-US', {
      timeZone: BAGHDAD_TIMEZONE,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23'
    });

    const parts = formatter.formatToParts(now);
    const weekday = parts.find((p) => p.type === 'weekday')?.value;
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? -1);

    const inWindow =
      (weekday === 'Thu' && hour >= 16) ||
      weekday === 'Fri';

    const arFormatter = new Intl.DateTimeFormat('ar-IQ', {
      timeZone: BAGHDAD_TIMEZONE,
      weekday: 'long',
      hour: 'numeric',
      minute: '2-digit'
    });

    return {
      inWindow,
      baghdadTimeLabel: arFormatter.format(now)
    };
  } catch {
    return {
      inWindow: false,
      baghdadTimeLabel: ''
    };
  }
}

export function formatArabicNumber(value) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0) {
    return null;
  }
  return new Intl.NumberFormat('ar-IQ').format(Math.floor(value));
}

export function buildShareMessage(url = SALAWAT_CANONICAL_URL) {
  return [
    'معًا نُصلّي عليه ﷺ 🤍',
    '',
    'ندعوك للمشاركة في مبادرة متين الأسبوعية للصلاة والسلام على نبينا محمد ﷺ.',
    '',
    'شارك بما تيسّر لك، وكن شريكًا في هذا الخير.',
    '',
    'انضم إلينا:',
    url
  ].join('\n');
}

function parsePositiveInt(val) {
  if (typeof val === 'number' && Number.isFinite(val) && val >= 0) {
    return Math.floor(val);
  }
  if (typeof val === 'string' && /^\d+$/.test(val.trim())) {
    return Number.parseInt(val.trim(), 10);
  }
  return null;
}

/**
 * Optionally fetches public, aggregate campaign status & stats if a trusted
 * public read-only endpoint is configured at build time.
 *
 * Never polls, never queries individual rows, never uses service-role credentials,
 * and never reports an unverified "active" state when remote availability cannot be verified.
 */
export async function fetchVerifiedCampaignSnapshot(signal) {
  const endpoint = import.meta.env?.VITE_SALAWAT_PUBLIC_API_URL?.trim();
  const schedule = getBaghdadScheduleState();

  if (!endpoint) {
    return {
      verified: false,
      status: null,
      stats: null,
      schedule
    };
  }

  try {
    const headers = { Accept: 'application/json' };
    const publicAnonKey = import.meta.env?.VITE_SUPABASE_ANON_KEY?.trim();
    if (publicAnonKey) {
      headers.apikey = publicAnonKey;
      headers.Authorization = `Bearer ${publicAnonKey}`;
    }

    const res = await fetch(endpoint, { method: 'GET', headers, signal });
    if (!res.ok) {
      return { verified: false, status: null, stats: null, schedule };
    }

    const raw = await res.json();
    const data = Array.isArray(raw) ? raw[0] : raw;
    if (!data || typeof data !== 'object') {
      return { verified: false, status: null, stats: null, schedule };
    }

    const remoteEnabled =
      typeof data.enabled === 'boolean'
        ? data.enabled
        : typeof data.is_enabled === 'boolean'
          ? data.is_enabled
          : null;

    let status = null;
    if (remoteEnabled === false || data.status === 'disabled') {
      status = STATUS_COPY.disabled;
    } else if (remoteEnabled === true) {
      const isActive =
        typeof data.is_active === 'boolean'
          ? data.is_active
          : data.status === 'active'
            ? true
            : data.status === 'inactive'
              ? false
              : schedule.inWindow;
      status = isActive ? STATUS_COPY.active : STATUS_COPY.inactive;
    }

    const targetCount = parsePositiveInt(data.target_count ?? data.targetCount ?? data.target);
    const totalContributions = parsePositiveInt(
      data.total_contributions ?? data.totalContributions ?? data.total_count ?? data.totalCount
    );
    const participantCount = parsePositiveInt(
      data.participant_count ?? data.participantCount ?? data.participants
    );

    const hasAnyStats =
      targetCount !== null || totalContributions !== null || participantCount !== null;

    const progressPercent =
      targetCount && targetCount > 0 && totalContributions !== null
        ? Math.min(100, Math.round((totalContributions / targetCount) * 100))
        : null;

    return {
      verified: status !== null,
      status,
      stats: hasAnyStats
        ? {
            targetCount,
            totalContributions,
            participantCount,
            progressPercent
          }
        : null,
      schedule
    };
  } catch {
    return {
      verified: false,
      status: null,
      stats: null,
      schedule
    };
  }
}
