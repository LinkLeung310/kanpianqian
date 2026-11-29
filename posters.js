// Each entry is a MoviePosterDB free preview and its linked archive record.
// Store only known film/edition matches; image paths are copied from the archive.
const posters = new Map([
  ["ne-zha-2", "25_02/2025/34956443/s_nezha-mo-tong-nao-hai-movie-poster_3e2f1d23.jpg?v=2", "de/nezha-mo-tong-nao-hai/p/01JM97WP58GDE4RY99KT149Y3N"],
  ["ne-zha", "21_01/2019/10627720/s_10627720_1f7b14f4.jpg", "ne-zha-zhi-mo-tong-jiang-shi/p/01EWJKCXBG0YV9KYSXBWMPV0KJ"],
  ["zootopia-2", "25_09/2025/26443597/s_zootopia-2-movie-poster_b47e3469.png?v=2", "zootopia-2/p/01K6B5P4MRS6S4W5ZKJ24T432S"],
  ["wandering-earth-2", "24_09/2023/13539646/t_the-wandering-earth-2-movie-poster_d38bd4ce.jpg?v=2", "de/li-lang-d-qi-2/p/01J8591BKR971YBT2JG7QHQ9ZD"],
  ["chang-an", "26_05/0/27922374/t_-movie-poster_57fbff43.jpg?v=2", "es/chang-an/p/01KSX231KG3JEKPQPEA6HJV8JD"],
  ["no-more-bets", "24_09/2023/28076784/t_gu-zhu-yi-zhi-movie-poster_ca56d01b.jpg?v=2", "fr/gu-zhu-yi-zhi/p/01J8M1ZGJR5KQBXRKMR201S3MP"],
  ["full-river-red", "23_02/2023/21148018/t_man-jiang-hong-movie-poster_dcb2bde1.jpg?v=2", "de/man-jiang-hong-2023/p/01GRMSDJ38JZP1KBF5EJ64EEHH"],
  ["successor", "26_10/2024/32613601/t_successor-movie-poster_800c751a.jpg?v=2", "successor/p/01M4DA3E95RHMTV12BHPESD7M0"],
  ["titanic", "12_06/1997/120338/s_120338_80e415d1.jpg?v=2", "titanic/p/016YT1SJTRC95G7R98XAA66JKE"],
  ["avatar", "10_08/2009/499549/s_499549_43475538.jpg?v=2", "avatar/p/0158ZC02DR48DQP7TZ1K440PAJ"],
  ["interstellar", "14_09/2014/816692/s_816692_593eaeff.jpg?v=2", "interstellar/p/019247J0N8CR17KSX97Y1ZNPB6"],
  ["dune-2", "24_02/2024/15239678/s_dune-part-two-movie-poster_18c5c05f.jpg?v=2", "dune-part-two/p/01HP8XAHJGDDE2WBPCVRB3QYGD"],
  ["spider-verse", "24_10/2023/9362722/s_spider-man-across-the-spider-verse-movie-poster_e391b946.png", "spider-man-across-the-spider-verse-2023/p/01JAD63MFR3MKKW85WFC98JDQT"],
  ["inception", "10_06/2010/1375666/s_1375666_07030c72.jpg?v=2", "inception/p/0155NQ7D80V4AWY9SSBTSJ3YSJ"],
  ["wild-robot", "24_08/2024/29623480/s_the-wild-robot-movie-poster_bc8506a4.png?v=2", "the-wild-robot/p/01J64Q57N06N89NJH0X6YN6JA8"],
  ["coco", "19_12/2017/2380307/s_2380307_0d92bcc1.jpg?v=2", "coco-2017/p/01DXEVDCN0BBWG9QC8NNQY6FBZ"],
  ["avengers-endgame", "22_09/2019/4154796/s_4154796_ae45ec31.jpg", "avengers-endgame-2019/p/01GC9MFYS0DDRVG9QAKBKPTHSV"],
].map(([id, image, source]) => [
  id,
  { image: `https://posters.movieposterdb.com/${image}`, source: `https://movieposterdb.com/${source}` },
]));

export function posterFor(filmId) {
  return posters.get(filmId) || null;
}
