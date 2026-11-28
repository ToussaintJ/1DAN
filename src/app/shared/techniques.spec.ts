import { TECHNIQUE_GROUPS } from './techniques';

/**
 * UV2 technical programme (annexe 1 of the France Judo grade regulation), 1st to 3rd dan.
 * Since the 2026/2027 regulation, UV2 covers nage-waza and ne-waza only (no jujitsu defences).
 * Update this list when France Judo publishes a new annexe 1.
 */
const PROGRAMME: Record<string, string[]> = {
  '1er dan': [
    // Koshi-waza
    'Harai-goshi',
    'Kubi-nage',
    'Koshi-guruma',
    'O-goshi',
    'Tsurikomi-goshi',
    'Uchi-mata',
    'Uki-goshi',
    // Te-waza
    'Ippon-seoi-nage',
    'Kata-guruma',
    'Uki-otoshi',
    'Tai-otoshi',
    'Morote-seoi-nage',
    // Ashi-waza
    'De-ashi-barai',
    'Hiza-guruma',
    'Sasae-tsurikomi-ashi',
    'Ko-soto-gari',
    'Ko-uchi-gari',
    'Okuri-ashi-barai',
    'O-soto-gari',
    'O-uchi-gari',
    // Sutemi-waza
    'Sumi-gaeshi',
    'Tomoe-nage',
    // Osaekomi-waza
    'Hon-gesa-gatame',
    'Kami-shiho-gatame',
    'Yoko-shiho-gatame',
    'Tate-shiho-gatame',
    'Ushiro-gesa-gatame',
    // Shime-waza
    'Gyaku-juji-jime',
    'Hadaka-jime',
    'Kata-juji-jime',
    'Nami-juji-jime',
    'Okuri-eri-jime',
    // Kansetsu-waza
    'Ude-hishigi-juji-gatame',
    'Ude-hishigi-ude-gatame',
    'Ude-garami',
  ],
  '2e dan': [
    'Hane-goshi',
    'Sode-tsurikomi-goshi',
    'Tsuri-goshi',
    'Eri-seoi-nage',
    'Te-guruma',
    'Morote-gari',
    'Kuchiki-taoshi',
    'O-guruma',
    'Ashi-guruma',
    'Ko-soto-gake',
    'O-soto-otoshi',
    'Tsubame-gaeshi',
    'Ura-nage',
    'Tani-otoshi',
    'Yoko-guruma',
    'Yoko-gake',
    'Ko-uchi-makikomi',
    'Yoko-tomoe-nage',
    'Uki-waza',
    'Kuzure-kami-shiho-gatame',
    'Kuzure-gesa-gatame',
    'Kuzure-tate-shiho-gatame',
    'Kuzure-yoko-shiho-gatame',
    'Sankaku-jime',
    'Kata-ha-jime',
    'Kata-te-jime',
    'Sode-guruma-jime',
    'Ude-hishigi-hiza-gatame',
    'Ude-hishigi-waki-gatame',
  ],
  '3e dan': [
    'Utsuri-goshi',
    'Ushiro-goshi',
    'Sumi-otoshi',
    'Kibisu-gaeshi',
    'Uchi-mata-sukashi',
    'Sukui-nage',
    'Yama-arashi',
    'Seoi-otoshi',
    'Harai-tsurikomi-ashi',
    'O-soto-guruma',
    'O-soto-gaeshi',
    'Soto-makikomi',
    'Harai-makikomi',
    'Yoko-wakare',
    'Yoko-otoshi',
    'Tawara-gaeshi',
    'Daki-wakare',
    'Makura-gesa-gatame',
    'Kata-gatame',
    'Morote-jime',
    'Tsukkomi-jime',
    'Ashi-gatame-jime',
    'Ryo-te-jime',
    'Ude-hishigi-ashi-gatame',
    'Ude-hishigi-sankaku-gatame',
    'Ude-hishigi-hara-gatame',
  ],
};

const ALL = TECHNIQUE_GROUPS.flatMap((g) => g.techniques);

describe('TECHNIQUE_GROUPS (UV2 programme)', () => {
  for (const [dan, names] of Object.entries(PROGRAMME)) {
    it(`matches the ${dan} programme exactly`, () => {
      const actual = ALL.filter((t) => t.dan === dan)
        .map((t) => t.name)
        .sort();
      expect(actual).toEqual([...names].sort());
    });
  }

  it('only uses dan levels from the programme', () => {
    const levels = new Set(ALL.map((t) => t.dan));
    expect([...levels].sort()).toEqual(Object.keys(PROGRAMME).sort());
  });

  it('has no duplicate technique names', () => {
    const names = ALL.map((t) => t.name);
    expect(new Set(names).size).toBe(names.length);
  });

  it('links every technique to a YouTube video', () => {
    for (const t of ALL) {
      expect(t.videoUrl)
        .withContext(t.name)
        .toMatch(/youtube\.com\/watch\?v=[\w-]{11}/);
    }
  });

  it('never reuses the same video for two techniques', () => {
    const ids = ALL.map((t) => t.videoUrl.match(/v=([\w-]{11})/)?.[1]);
    const dupes = ids.filter((id, i) => ids.indexOf(id) !== i);
    expect(dupes).toEqual([]);
  });

  it('points "other sources" links to a search, not a single video', () => {
    for (const t of ALL.filter((x) => x.searchUrl)) {
      expect(t.searchUrl).withContext(t.name).toContain('/results?search_query=');
    }
  });
});
