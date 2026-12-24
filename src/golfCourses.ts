export interface StaticCourse {
  name: string
  lat: number
  lon: number
  prefecture: string
  city?: string
  aliases?: string[]
}

function normalize(s: string): string {
  return s
    .toLowerCase()
    .replace(/廣/g, '広')
    .replace(/樂/g, '楽')
    .replace(/ヶ/g, 'ケ')
    .replace(/ヵ/g, 'カ')
    .replace(/[･・]/g, '')
    .replace(/倶楽部|倶樂部/g, 'club')
    .replace(/ゴルフクラブ|ゴルフ倶楽部|ゴルフ倶樂部/g, 'gc')
    .replace(/カントリークラブ|カントリー倶楽部|カントリー倶樂部/g, 'cc')
    .replace(/カントリー/g, 'cc')
    .replace(/ゴルフ/g, 'gc')
    .replace(/\s+/g, '')
    .replace(/　/g, '')
}

export const STATIC_COURSES: StaticCourse[] = [
  // 関東・静岡
  { name: '太平洋クラブ 御殿場コース', lat: 35.308, lon: 138.931, prefecture: '静岡県', city: '御殿場市', aliases: ['太平洋御殿場', 'パシフィック御殿場'] },
  { name: '太平洋クラブ 益子コース', lat: 36.474, lon: 140.188, prefecture: '栃木県', city: '益子町', aliases: ['太平洋益子'] },
  { name: '太平洋クラブ 市原コース', lat: 35.434, lon: 140.171, prefecture: '千葉県', city: '市原市', aliases: ['太平洋市原'] },
  { name: '太平洋クラブ 江南コース', lat: 36.049, lon: 139.372, prefecture: '埼玉県', city: '本庄市', aliases: ['太平洋江南'] },
  { name: '川奈ホテルゴルフコース 富士コース', lat: 34.930, lon: 138.930, prefecture: '静岡県', city: '伊東市', aliases: ['川奈', '川奈ホテル', '川奈富士'] },
  { name: '川奈ホテルゴルフコース 大島コース', lat: 34.932, lon: 138.928, prefecture: '静岡県', city: '伊東市', aliases: ['川奈大島'] },
  { name: '東京ゴルフ倶楽部', lat: 35.851, lon: 139.345, prefecture: '埼玉県', city: '入間郡', aliases: ['東京GC', '東京gc'] },
  { name: '武蔵カントリー倶楽部 豊岡コース', lat: 35.916, lon: 139.334, prefecture: '埼玉県', city: '入間市', aliases: ['武蔵CC', '武蔵カントリー', '武蔵豊岡'] },
  { name: '程ヶ谷カントリー倶楽部', lat: 35.494, lon: 139.450, prefecture: '神奈川県', city: '横浜市', aliases: ['程ヶ谷CC', '程ケ谷', '程ヶ谷'] },
  { name: 'よみうりゴルフ倶楽部', lat: 35.760, lon: 139.493, prefecture: '東京都', city: '稲城市', aliases: ['読売GC', 'よみうりGC'] },
  { name: '宍戸ヒルズカントリークラブ', lat: 36.393, lon: 140.412, prefecture: '茨城県', city: '笠間市', aliases: ['宍戸ヒルズ', '宍戸'] },
  { name: '茨城ゴルフ倶楽部', lat: 36.240, lon: 140.320, prefecture: '茨城県', city: '小美玉市', aliases: ['茨城GC'] },
  { name: '烏山城カントリークラブ', lat: 36.656, lon: 140.162, prefecture: '栃木県', city: '那須烏山市', aliases: ['烏山城CC', '烏山城'] },
  { name: '那須ゴルフクラブ', lat: 36.984, lon: 140.044, prefecture: '栃木県', city: '那須町', aliases: ['那須GC'] },
  { name: '軽井沢72ゴルフ 北コース', lat: 36.381, lon: 138.611, prefecture: '長野県', city: '軽井沢町', aliases: ['軽井沢72', '軽井沢ゴルフ', '72ゴルフ'] },
  { name: '軽井沢カントリークラブ', lat: 36.353, lon: 138.568, prefecture: '長野県', city: '軽井沢町', aliases: ['軽井沢CC', '軽井沢カントリー'] },
  { name: '成田ハイツリーゴルフ倶楽部', lat: 35.787, lon: 140.366, prefecture: '千葉県', city: '成田市', aliases: ['成田ハイツリー', 'ハイツリー'] },
  { name: '千葉カントリー倶楽部 野田コース', lat: 35.958, lon: 139.864, prefecture: '千葉県', city: '野田市', aliases: ['千葉CC野田', '千葉カントリー野田'] },
  { name: '我孫子ゴルフ倶楽部', lat: 35.866, lon: 140.066, prefecture: '千葉県', city: '我孫子市', aliases: ['我孫子GC'] },
  { name: '習志野カントリークラブ', lat: 35.722, lon: 140.018, prefecture: '千葉県', city: '千葉市', aliases: ['習志野CC'] },
  { name: 'JGMゴルフクラブ笠間', lat: 36.370, lon: 140.284, prefecture: '茨城県', city: '笠間市', aliases: ['JGM笠間'] },
  { name: '霞ヶ関カンツリー倶楽部 東コース', lat: 35.861, lon: 139.395, prefecture: '埼玉県', city: 'ふじみ野市', aliases: ['霞ヶ関CC', '霞ヶ関カンツリー', '霞ケ関'] },
  { name: '相模原ゴルフクラブ', lat: 35.571, lon: 139.337, prefecture: '神奈川県', city: '相模原市', aliases: ['相模原GC'] },
  { name: '藤沢カントリークラブ', lat: 35.404, lon: 139.424, prefecture: '神奈川県', city: '藤沢市', aliases: ['藤沢CC'] },
  // 関西
  { name: '廣野ゴルフ倶楽部', lat: 34.870, lon: 135.022, prefecture: '兵庫県', city: '三木市', aliases: ['広野GC', '廣野GC', '広野ゴルフ', '廣野ゴルフ'] },
  { name: '大阪ゴルフクラブ', lat: 34.649, lon: 135.526, prefecture: '大阪府', city: '羽曳野市', aliases: ['大阪GC'] },
  { name: 'クラシックゴルフ倶楽部', lat: 34.948, lon: 135.716, prefecture: '滋賀県', city: '甲賀市', aliases: ['クラシックGC'] },
  { name: '有馬カンツリー倶楽部', lat: 34.840, lon: 135.209, prefecture: '兵庫県', city: '三田市', aliases: ['有馬CC', '有馬カンツリー'] },
  { name: '六甲国際ゴルフ倶楽部', lat: 34.793, lon: 135.244, prefecture: '兵庫県', city: '神戸市', aliases: ['六甲GC', '六甲国際'] },
  { name: '武庫ノ台ゴルフコース', lat: 34.783, lon: 135.356, prefecture: '兵庫県', city: '伊丹市', aliases: ['武庫ノ台'] },
  // 中部
  { name: '名古屋ゴルフ倶楽部 和合コース', lat: 35.239, lon: 137.079, prefecture: '愛知県', city: '日進市', aliases: ['名古屋GC', '名古屋ゴルフ和合', '和合'] },
  { name: '三好カントリー倶楽部', lat: 35.091, lon: 137.071, prefecture: '愛知県', city: 'みよし市', aliases: ['三好CC', '三好カントリー'] },
  { name: '浜名湖カントリークラブ', lat: 34.774, lon: 137.664, prefecture: '静岡県', city: '浜松市', aliases: ['浜名湖CC', '浜名湖カントリー'] },
  // 九州
  { name: 'ザ・クイーンズヒルゴルフクラブ', lat: 33.617, lon: 130.418, prefecture: '福岡県', city: '飯塚市', aliases: ['クイーンズヒル'] },
  { name: '古賀ゴルフ・クラブ', lat: 33.722, lon: 130.551, prefecture: '福岡県', city: '古賀市', aliases: ['古賀GC', '古賀ゴルフ'] },
  { name: 'ザ・ロイヤルゴルフクラブ', lat: 33.509, lon: 130.646, prefecture: '福岡県', city: '太宰府市', aliases: ['ロイヤルGC'] },
  { name: '熊本空港カントリークラブ', lat: 32.872, lon: 130.857, prefecture: '熊本県', city: '菊陽町', aliases: ['熊本空港CC'] },
  // 北海道
  { name: '札幌ゴルフ倶楽部 輪厚コース', lat: 43.086, lon: 141.619, prefecture: '北海道', city: '北広島市', aliases: ['札幌GC', '輪厚'] },
  { name: '小樽カントリー倶楽部', lat: 43.232, lon: 141.019, prefecture: '北海道', city: '小樽市', aliases: ['小樽CC', '小樽カントリー'] },
  { name: 'ニドムクラシックコース', lat: 42.934, lon: 141.374, prefecture: '北海道', city: '千歳市', aliases: ['ニドム'] },
  // 東北
  { name: '仙台カントリー倶楽部', lat: 38.242, lon: 140.839, prefecture: '宮城県', city: '仙台市', aliases: ['仙台CC'] },
  { name: '蔵王カントリークラブ', lat: 38.118, lon: 140.422, prefecture: '宮城県', city: '蔵王町', aliases: ['蔵王CC', '蔵王カントリー'] },
]

export function searchStatic(query: string): StaticCourse[] {
  if (!query.trim()) return []
  const q = normalize(query)
  const qRaw = query.toLowerCase().replace(/\s+/g, '').replace(/　/g, '')

  return STATIC_COURSES.filter((c) => {
    const nName = normalize(c.name)
    const rawName = c.name.toLowerCase().replace(/\s+/g, '')
    if (nName.includes(q) || rawName.includes(qRaw)) return true
    if (normalize(c.prefecture).includes(q) || c.prefecture.includes(query)) return true
    if (c.city && (normalize(c.city).includes(q) || c.city.includes(query))) return true
    if (c.aliases) {
      return c.aliases.some((a) => normalize(a).includes(q) || a.toLowerCase().includes(qRaw))
    }
    return false
  })
}
