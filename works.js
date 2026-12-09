/* 작업물 목록 (구글 드라이브 영상) — 장르별 · id = 드라이브 파일 ID.
   영상 추가: 해당 장르 items 에 { id: "파일ID", t: { ko, en, ja } } 한 줄을 넣으면 된다. */
const WORKS = {
  showcaseMs: 2400,   // 소개 옆 릴: 다음 장면으로 넘어가는 간격(밀리초) — 줄이면 더 빨라진다
  // 소개 옆 AI 영상 릴에 돌려 보여줄 영상 (파일 ID)
  showcase: ["1lfxeUCWmTBHl1PFp-AZl5wfFYOsL3eG7", "19VzyslSaisX3lYMhqHYjGV7KKmuvDeSc", "1I_DGAXYsDgaSVp18OUNQNfpoAwEO4o3Y", "1jnf878F6oMY6mb3oDSSS6ZqrhHWb7NaT", "1jydWa24y8CCSzkDOc1BAAyX2R2rS30O6", "1hg2p9BzY2mMJ1Mk8rrjuE3YS3vxPbKCK"],
  folders: {
    star: "https://drive.google.com/drive/folders/1XtMV_Qdz-5ZNhGU4CKbQB0KM1PPsEGAC",
    ai: "https://drive.google.com/drive/folders/1P1i24B9g29LB0NZ_-57-lVNJ_AVmAWng?usp=sharing",
    shop: "https://drive.google.com/drive/folders/1HtRkTFAUYrJT6D4He0aoj6uU0zVh_c8e?usp=drive_link",
  },
  genres: [
    {
      // 스타 예능 — 맨 앞. yt = 유튜브 쇼츠 ID. items = 한국어·영어판(@ConPop-k), itemsJa = 일본어판(@魂の耳福 · id 없이 yt 만 있으면 유튜브 썸네일)
      id: "star", ratio: "v",   // v = 세로 9:16 · h = 가로 16:9
      name: {"ko": "스타 예능", "en": "Star Variety Shorts", "ja": "スターバラエティショート"},
      items: [
        { id: "1znXHejocivZK0CsuOWtxefc95Remslf9", yt: "utyGKWk-gvQ", t: {"ko": "USJ 교복 무대, 카르멘만 보였던 이유", "en": "USJ school-uniform stage: why all eyes were on Carmen", "ja": "USJ制服ステージ、カルメンしか目に入らなかった理由"} },
        { id: "1UmD--iMLjE54u6W3cxMUP8Z4lQFZS2Ta", yt: "xjBbZY5uPYg", t: {"ko": "뮤뱅 MC 방지민이 무대에선 반칙인 이유", "en": "Music Bank MC 방지민: why she is unfair on stage", "ja": "ミュージックバンクMC 방지민、ステージでは反則な理由"} },
        { id: "18Fp9qiN2KC7JIcVn5Rt6zDgwdD5Zioju", yt: "fr3H83luuoM", t: {"ko": "베이비몬스터 고음에 소름", "en": "BABYMONSTER's high notes give goosebumps", "ja": "BABYMONSTERの高音に鳥肌"} },
        { id: "1sHcrSdCXso2B7YigtcCIKYUywpgraRyn", yt: "eVZEpfx81Lk", t: {"ko": "빅뱅 기립 라이브 소름", "en": "BIGBANG's standing-ovation live gives chills", "ja": "BIGBANGのスタンディングライブに鳥肌"} },
      ],
      itemsJa: [
        { yt: "W5bZqQC2SYI", t: {"ja": "この歌詞、刺さりすぎる… #BABYMONSTER"} },
        { yt: "7czOUn0br5c", t: {"ja": "笑った瞬間に空気が変わる女優"} },
        { yt: "CbqfHCqCovs", t: {"ja": "韓国の番組で全員を沼らせた日本の俳優"} },
        { yt: "_WLp_ght7do", t: {"ja": "俳優の一言で主題歌つくるの天才すぎる"} },
        { yt: "0QgL87qy2HM", t: {"ja": "顔面国宝なのに歌まで上手すぎる"} },
      ],
    },
    {
      id: "issue", ratio: "v",   // v = 세로 9:16 · h = 가로 16:9
      name: {"ko": "연예인 이슈 쇼츠", "en": "Celebrity Issue Shorts", "ja": "芸能人トピックショート"},
      items: [
        { id: "1vt3WzIv8zz2t1tzSWikMpBYuGUijrlMa", yt: "dHUB6D5SE7A", t: {"ko": "4년 열애 끝낸 아이유 이종석, 결별 3개월 만에 첫 포토월", "en": "4년 열애 끝낸 아이유 이종석, 결별 3개월 만에 첫 포토월", "ja": "4년 열애 끝낸 아이유 이종석, 결별 3개월 만에 첫 포토월"} },
        { id: "1TCAIpldfHuAg82xmrcJ4P1D5RAcMcIbw", yt: "qmVjGZN-Cds", t: {"ko": "팬한테 저격당한 리센느, 열흘 만에 방탄 지민까지 제쳤다", "en": "팬한테 저격당한 리센느, 열흘 만에 방탄 지민까지 제쳤다", "ja": "팬한테 저격당한 리센느, 열흘 만에 방탄 지민까지 제쳤다"} },
        { id: "11QgiwrJzQSNqKcq1ENZzuAfwChAm6i2f", yt: "P0gHboErRpA", t: {"ko": "신인감독 김연경 작전타임에 터진 한마디의 정체", "en": "신인감독 김연경 작전타임에 터진 한마디의 정체", "ja": "신인감독 김연경 작전타임에 터진 한마디의 정체"} },
        { id: "1NBfGEdrbOxQm-UimAERiSB7Gg7tdfPkh", yt: "LaeYV3qGbYM", t: {"ko": "수수료 8억에서 714억으로, 지드래곤 빅뱅 완전체의 숫자", "en": "수수료 8억에서 714억으로, 지드래곤 빅뱅 완전체의 숫자", "ja": "수수료 8억에서 714억으로, 지드래곤 빅뱅 완전체의 숫자"} },
      ],
    },
    {
      id: "shop", ratio: "v",   // v = 세로 9:16 · h = 가로 16:9
      name: {"ko": "쇼핑 쇼츠", "en": "Shopping Shorts", "ja": "ショッピングショート"},
      items: [
        { id: "1AcZIdYrPYJcQp1pkOUwXI0qf1kON6U9u", t: {"ko": "어깨에 걸었더니 손이 올라온 정체", "en": "어깨에 걸었더니 손이 올라온 정체", "ja": "어깨에 걸었더니 손이 올라온 정체"} },
        { id: "1xsw0-hxKivk8IfdwLXMxPCcGfziU9q1E", t: {"ko": "THIS KEYBOARD SOUND COSTS HOW MUCH?", "en": "THIS KEYBOARD SOUND COSTS HOW MUCH?", "ja": "THIS KEYBOARD SOUND COSTS HOW MUCH?"} },
        { id: "1SqzKfROeTRX_B6Ic14E5GvnVr9k11hDR", t: {"ko": "THIS PINK JELLY ISN'T DYED?!", "en": "THIS PINK JELLY ISN'T DYED?!", "ja": "THIS PINK JELLY ISN'T DYED?!"} },
      ],
    },
    {
      id: "drama", ratio: "h",   // v = 세로 9:16 · h = 가로 16:9
      name: {"ko": "영화·드라마 AI 영상", "en": "Movie & Drama AI Video", "ja": "映画・ドラマ AI映像"},
      items: [
        { id: "19VzyslSaisX3lYMhqHYjGV7KKmuvDeSc", t: {"ko": "사극 아침 식탁", "en": "Period drama — breakfast table", "ja": "時代劇 — 朝の食卓"} },
        { id: "1c0uiVbuChwTfRWNPemM9ABJAbe39NS5S", t: {"ko": "창가 요람으로 다가가는 카메라", "en": "Camera move to the cradle", "ja": "窓辺のゆりかごへ"} },
        { id: "1fY1-2UZhEn06nktC7R3h5c_ao_zo9z9o", t: {"ko": "카페에서 신문을 흔드는 남자", "en": "Man waving a newspaper in a café", "ja": "カフェで新聞を振る男"} },
        { id: "1I_DGAXYsDgaSVp18OUNQNfpoAwEO4o3Y", t: {"ko": "교차하는 기차", "en": "Trains crossing", "ja": "すれ違う列車"} },
        { id: "1u_GdqEUuj1hvYXlVk1wmKz_BIOb7jdeX", t: {"ko": "세라노의 집결", "en": "Serrano rally", "ja": "セラーノの決起"} },
        { id: "1W9OfB3nlxWWsDmByUVxMPhUS6Ag8S6v4", t: {"ko": "승차권을 든 여인", "en": "Woman holding a ticket", "ja": "切符を持つ女性"} },
        { id: "1jydWa24y8CCSzkDOc1BAAyX2R2rS30O6", t: {"ko": "창가에서 편지를 읽는 여인", "en": "Woman reading a letter", "ja": "窓辺で手紙を読む女性"} },
        { id: "11n4zqp33p7O6JiM824yCuosivAslvVjQ", t: {"ko": "메이킹 영상", "en": "Making-of", "ja": "メイキング"} },
      ],
    },
    {
      id: "brand", ratio: "v",   // v = 세로 9:16 · h = 가로 16:9
      name: {"ko": "브랜드 캐릭터 릴스", "en": "Brand Character Reels", "ja": "ブランドキャラクターリール"},
      items: [
        { id: "1DN8649Xfp3ld84RZmOjGFKAWWkuNMTBA", t: {"ko": "한병든든 · 건강", "en": "Hanbyeong Deundeun · Health", "ja": "한병든든 · ヘルス"} },
        { id: "1u-FTJsD4_tFVwwQtJbb1va7ejDiwLD8C", t: {"ko": "십분떡 · 음식", "en": "Sipbun Tteok · Food", "ja": "십분떡 · フード"} },
        { id: "118tFGRpcqyJElglKxp-4nHx8cu-FR2be", t: {"ko": "삼분광 · 자동차", "en": "Sambun Gwang · Car care", "ja": "삼분광 · カーケア"} },
      ],
    },
    {
      id: "mood", ratio: "h",   // v = 세로 9:16 · h = 가로 16:9
      name: {"ko": "무드·분위기 영상", "en": "Mood & Ambient Video", "ja": "ムード・アンビエント映像"},
      items: [
        { id: "1yV5p0JOPtT563gbJaBtXEZXs8vl1iGmh", t: {"ko": "눈 내리는 마을의 마차", "en": "Carriage in a snowy village", "ja": "雪の町の馬車"} },
        { id: "1YhLY7Px7WvSwT5rXz4rMhAKc1whfGBnv", t: {"ko": "다리 위의 크리스마스 마차", "en": "Christmas carriage on the bridge", "ja": "橋の上のクリスマスの馬車"} },
        { id: "1lfxeUCWmTBHl1PFp-AZl5wfFYOsL3eG7", t: {"ko": "크리스마스 벽난로", "en": "Christmas fireplace", "ja": "クリスマスの暖炉"} },
        { id: "1jnf878F6oMY6mb3oDSSS6ZqrhHWb7NaT", t: {"ko": "눈 내리는 창가의 피아노", "en": "Piano by a snowy window", "ja": "雪の窓辺のピアノ"} },
        { id: "1hg2p9BzY2mMJ1Mk8rrjuE3YS3vxPbKCK", t: {"ko": "공방의 양초", "en": "Candle workshop", "ja": "工房のキャンドル"} },
        { id: "1Qjlkp5xcS8NZTCr0hCY3XNnB1bmglgZB", t: {"ko": "양초 심지 손질", "en": "Trimming a candle wick", "ja": "キャンドルの芯を整える"} },
      ],
    },
  ],
};
