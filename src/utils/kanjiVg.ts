// Official KanjiVG SVG loader, parser, and multi-tier cache (memory + localStorage + Cache API)

export interface KanjiVgStroke {
  index: number; // 1-based stroke number
  id: string;
  d: string;
  kvgType: string;
  labelJp: string;
  labelEn: string;
  labelMm: string;
  numberPos: { x: number; y: number } | null;
}

export interface ParsedKanjiVg {
  kanji: string;
  hex: string;
  viewBox: string;
  strokes: KanjiVgStroke[];
  source: 'kanjivg' | 'offline-fallback';
}

export const KANJIVG_CDN_BASE = 'https://cdn.jsdelivr.net/gh/KanjiVG/kanjivg@master/kanji';
const MEMORY_CACHE = new Map<string, ParsedKanjiVg>();
const STORAGE_PREFIX = 'kanjivg_svg_v1_';
const CACHE_API_NAME = 'kanjivg-svg-v1';

interface StrokeTypeDescription {
  labelJp: string;
  labelEn: string;
  labelMm: string;
}

const KVG_TYPE_MAP: Record<string, StrokeTypeDescription> = {
  '㇐': {
    labelJp: '横画（よこかく）',
    labelEn: 'Horizontal stroke',
    labelMm: 'အလျားလိုက်မျဉ်း (ဘယ်မှညာသို့)'
  },
  '㇑': {
    labelJp: '縦画（たてかく）',
    labelEn: 'Vertical stroke',
    labelMm: 'ဒေါင်လိုက်မျဉ်း (အပေါ်မှအောက်သို့)'
  },
  '㇒': {
    labelJp: '左払い（ひだりはらい）',
    labelEn: 'Left sweep',
    labelMm: 'ဘယ်ဘက်သို့ သိမ်းဆွဲချက်'
  },
  '㇏': {
    labelJp: '右払い（みぎはらい）',
    labelEn: 'Right sweep',
    labelMm: 'ညာဘက်သို့ သိမ်းဆွဲချက်'
  },
  '㇔': {
    labelJp: '点（てん）',
    labelEn: 'Dot stroke',
    labelMm: 'အစက်ချချက်'
  },
  '㇀': {
    labelJp: '跳ね上げ（はねあげ）',
    labelEn: 'Upward flick',
    labelMm: 'အပေါ်သို့ ခတ်တင်ဆွဲချက်'
  },
  '㇚': {
    labelJp: '縦鉤（たてかぎ）',
    labelEn: 'Vertical hook',
    labelMm: 'ဒေါင်လိုက်ချိတ်ဆွဲချက်'
  },
  '㇕': {
    labelJp: '横折（よこおれ）',
    labelEn: 'Horizontal-vertical turn',
    labelMm: 'အလျားလိုက်မှ အောက်သို့ ထောင့်ချိုးချက်'
  },
  '㇖': {
    labelJp: '横鉤（よこかぎ）',
    labelEn: 'Horizontal hook',
    labelMm: 'အလျားလိုက် ချိတ်ချက်'
  },
  '㇆': {
    labelJp: '横折鉤（よこおれかぎ）',
    labelEn: 'Horizontal-vertical hook',
    labelMm: 'အလျားလိုက်ထောင့်ချိုး ချိတ်ချက်'
  },
  '㇇': {
    labelJp: '横払い（よこはらい）',
    labelEn: 'Horizontal-left sweep',
    labelMm: 'အလျားလိုက်မှ ဘယ်သို့သိမ်းဆွဲချက်'
  },
  '㇈': {
    labelJp: '横折曲がり鉤',
    labelEn: 'Horizontal-turn curved hook',
    labelMm: 'အလျားလိုက်ချိုး ကွေးချိတ်ချက်'
  },
  '㇉': {
    labelJp: '縦折折鉤',
    labelEn: 'Vertical-double-turn hook',
    labelMm: 'ဒေါင်လိုက်နှစ်ထပ်ချိုး ချိတ်ချက်'
  },
  '㇊': {
    labelJp: '横折上げ',
    labelEn: 'Horizontal-turn upward',
    labelMm: 'အလျားလိုက်ချိုး အပေါ်ခတ်ချက်'
  },
  '㇋': {
    labelJp: '横折折払い',
    labelEn: 'Horizontal-double-turn sweep',
    labelMm: 'အလျားလိုက်နှစ်ထပ်ချိုး သိမ်းဆွဲချက်'
  },
  '㇌': {
    labelJp: '横払い曲がり鉤',
    labelEn: 'Horizontal-sweep curved hook',
    labelMm: 'အလျားလိုက်ကွေး ချိတ်ချက်'
  },
  '㇗': {
    labelJp: '縦折（たておれ）',
    labelEn: 'Vertical-horizontal turn',
    labelMm: 'ဒေါင်လိုက်မှ ညာသို့ ထောင့်ချိုးချက်'
  },
  '㇄': {
    labelJp: '縦折（たておれ）',
    labelEn: 'Vertical-horizontal turn',
    labelMm: 'ဒေါင်လိုက်မှ ညာသို့ ထောင့်ချိုးချက်'
  },
  '㇙': {
    labelJp: '縦上げ（たてあげ）',
    labelEn: 'Vertical upward flick',
    labelMm: 'ဒေါင်လိုက်မှ အပေါ်ခတ်ချက်'
  },
  '㇟': {
    labelJp: '縦曲がり鉤（たてまがりかぎ）',
    labelEn: 'Vertical curved hook',
    labelMm: 'ဒေါင်လိုက်ကွေး ချိတ်ချက်'
  },
  '㇁': {
    labelJp: '曲がり鉤（まがりかぎ）',
    labelEn: 'Curved hook',
    labelMm: 'ကွေးချိတ်ဆွဲချက်'
  },
  '㇂': {
    labelJp: '斜め鉤（ななめかぎ）',
    labelEn: 'Slanted hook',
    labelMm: 'စောင်းချိတ်ဆွဲချက်'
  },
  '㇃': {
    labelJp: '平鉤（ひらかぎ）',
    labelEn: 'Flat curved hook',
    labelMm: 'ပြားကွေး ချိတ်ချက်'
  },
  '㇛': {
    labelJp: 'くの字（くのじ）',
    labelEn: 'Angle sweep',
    labelMm: 'ထောင့်ချိုး စောင်းဆွဲချက်'
  },
  '㇜': {
    labelJp: '左払い折れ',
    labelEn: 'Left sweep turn',
    labelMm: 'ဘယ်သိမ်း ထောင့်ချိုးချက်'
  },
  '㇢': {
    labelJp: '斜め払い',
    labelEn: 'Diagonal sweep',
    labelMm: 'ထောင့်ဖြတ် သိမ်းဆွဲချက်'
  },
  '㇣': {
    labelJp: '円画',
    labelEn: 'Curved stroke',
    labelMm: 'အကွေးမျဉ်းချက်'
  }
};

/**
 * Converts a single Kanji character into its 5-digit lowercase hex Unicode codepoint for KanjiVG.
 * Example: '飛' -> '098db'
 */
export function kanjiToHexCodepoint(kanji: string): string {
  const cp = kanji.trim().codePointAt(0);
  if (!cp) return '00000';
  return cp.toString(16).toLowerCase().padStart(5, '0');
}

export function getKanjiVgUrl(kanji: string): string {
  return `${KANJIVG_CDN_BASE}/${kanjiToHexCodepoint(kanji)}.svg`;
}

/**
 * Describe an official KanjiVG kvg:type attribute (e.g. '㇐', '㇑a', '㇕b')
 */
export function describeKvgType(rawType: string): StrokeTypeDescription {
  const trimmed = (rawType || '').trim();
  const baseChar = trimmed.length > 0 ? Array.from(trimmed)[0] : '';
  if (baseChar && KVG_TYPE_MAP[baseChar]) {
    return KVG_TYPE_MAP[baseChar];
  }
  return {
    labelJp: '基本画（きほんかく）',
    labelEn: 'Standard stroke',
    labelMm: 'အခြေခံစုတ်ချက်'
  };
}

/**
 * Parses raw KanjiVG SVG XML text into ordered strokes and exact stroke-number positions.
 * Works cleanly in both browser (DOMParser) and Node.js test environments (regex fallback).
 */
export function parseKanjiVgSvg(svgText: string, kanji: string): ParsedKanjiVg {
  const hex = kanjiToHexCodepoint(kanji);
  const viewBoxMatch = svgText.match(/viewBox=["']([^"']+)["']/i);
  const viewBox = viewBoxMatch ? viewBoxMatch[1] : '0 0 109 109';

  const numberPositions = new Map<number, { x: number; y: number }>();

  // Extract stroke numbers from <text transform="matrix(1 0 0 1 x y)">N</text>
  const textRegex = /<text\b[^>]*transform=["']matrix\(\s*1\s+0\s+0\s+1\s+([-\d.]+)\s+([-\d.]+)\s*\)["'][^>]*>\s*(\d+)\s*<\/text>/gi;
  let tm: RegExpExecArray | null;
  while ((tm = textRegex.exec(svgText)) !== null) {
    const x = parseFloat(tm[1]);
    const y = parseFloat(tm[2]);
    const num = parseInt(tm[3], 10);
    if (!Number.isNaN(x) && !Number.isNaN(y) && !Number.isNaN(num)) {
      numberPositions.set(num, { x, y });
    }
  }

  // Extract ordered <path> stroke elements (KanjiVG ids end with -s1, -s2, ...)
  const strokes: KanjiVgStroke[] = [];
  const pathTagRegex = /<path\b([^>]*?)\/?\s*>/gi;
  let pm: RegExpExecArray | null;
  let seq = 0;

  while ((pm = pathTagRegex.exec(svgText)) !== null) {
    const attrs = pm[1];
    const dMatch = attrs.match(/\bd=["']([^"']+)["']/i);
    if (!dMatch) continue;

    const idMatch = attrs.match(/\bid=["']([^"']+)["']/i);
    const id = idMatch ? idMatch[1] : `kvg:${hex}-s${seq + 1}`;
    const strokeNumMatch = id.match(/-s(\d+)$/);
    const strokeIndex = strokeNumMatch ? parseInt(strokeNumMatch[1], 10) : seq + 1;

    const typeMatch = attrs.match(/\bkvg:type=["']([^"']+)["']/i);
    const kvgType = typeMatch ? typeMatch[1] : '';
    const desc = describeKvgType(kvgType);

    seq++;
    strokes.push({
      index: strokeIndex,
      id,
      d: dMatch[1].trim(),
      kvgType,
      labelJp: desc.labelJp,
      labelEn: desc.labelEn,
      labelMm: desc.labelMm,
      numberPos: numberPositions.get(strokeIndex) || null
    });
  }

  // Sort explicitly by stroke index to guarantee strict Japanese stroke order
  strokes.sort((a, b) => a.index - b.index);

  return {
    kanji,
    hex,
    viewBox,
    strokes,
    source: 'kanjivg'
  };
}

function readLocalStorageSvg(hex: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(`${STORAGE_PREFIX}${hex}`);
  } catch {
    return null;
  }
}

function writeLocalStorageSvg(hex: string, svgText: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`${STORAGE_PREFIX}${hex}`, svgText);
  } catch {
    // If localStorage quota is full, evict oldest KanjiVG entries and retry once
    try {
      const keysToRemove: string[] = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (k && k.startsWith(STORAGE_PREFIX)) {
          keysToRemove.push(k);
        }
      }
      keysToRemove.slice(0, Math.min(30, keysToRemove.length)).forEach(k => {
        window.localStorage.removeItem(k);
      });
      window.localStorage.setItem(`${STORAGE_PREFIX}${hex}`, svgText);
    } catch {
      // ignore storage failure gracefully
    }
  }
}

async function readCacheApiSvg(url: string): Promise<string | null> {
  if (typeof window === 'undefined' || !('caches' in window)) return null;
  try {
    const cache = await window.caches.open(CACHE_API_NAME);
    const res = await cache.match(url);
    if (res && res.ok) {
      return await res.text();
    }
  } catch {
    // ignore
  }
  return null;
}

async function writeCacheApiSvg(url: string, svgText: string): Promise<void> {
  if (typeof window === 'undefined' || !('caches' in window)) return;
  try {
    const cache = await window.caches.open(CACHE_API_NAME);
    await cache.put(
      url,
      new Response(svgText, {
        status: 200,
        headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' }
      })
    );
  } catch {
    // ignore
  }
}

/**
 * Loads official KanjiVG stroke data for a Kanji character with memory, Cache API, and localStorage caching.
 */
export async function loadKanjiVgData(
  kanji: string,
  signal?: AbortSignal
): Promise<ParsedKanjiVg> {
  const hex = kanjiToHexCodepoint(kanji);
  const cachedMem = MEMORY_CACHE.get(hex);
  if (cachedMem) return cachedMem;

  const url = getKanjiVgUrl(kanji);

  // 1. Check localStorage cache
  const lsSvg = readLocalStorageSvg(hex);
  if (lsSvg) {
    const parsed = parseKanjiVgSvg(lsSvg, kanji);
    if (parsed.strokes.length > 0) {
      MEMORY_CACHE.set(hex, parsed);
      return parsed;
    }
  }

  // 2. Check Cache API
  const cacheApiSvg = await readCacheApiSvg(url);
  if (cacheApiSvg) {
    const parsed = parseKanjiVgSvg(cacheApiSvg, kanji);
    if (parsed.strokes.length > 0) {
      MEMORY_CACHE.set(hex, parsed);
      writeLocalStorageSvg(hex, cacheApiSvg);
      return parsed;
    }
  }

  // 3. Fetch from KanjiVG CDN
  try {
    const res = await fetch(url, { signal, mode: 'cors' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const svgText = await res.text();
    const parsed = parseKanjiVgSvg(svgText, kanji);
    if (parsed.strokes.length === 0) {
      throw new Error('No stroke paths found in KanjiVG SVG');
    }
    MEMORY_CACHE.set(hex, parsed);
    writeLocalStorageSvg(hex, svgText);
    void writeCacheApiSvg(url, svgText);
    return parsed;
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') {
      throw err;
    }
    return {
      kanji,
      hex,
      viewBox: '0 0 109 109',
      strokes: [],
      source: 'offline-fallback'
    };
  }
}
