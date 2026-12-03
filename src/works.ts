// ★ 作品はここに追加します。画像は public/images/ に置き、"images/ファイル名" と書きます

export type Category = "Web制作" | "デザイン" | "プログラミング" | "アプリ開発";

export interface Work {
  title: string;
  category: Category;
  summary: string;
  description: string;
  tech: string[];
  image?: string;
  url?: string; // 公開サイトのURL
  repo?: string; // GitHubリポジトリのURL
  year: number;
}

export const works: Work[] = [
  {
    title: "みなもとリハビリクリニック",
    category: "Web制作",
    summary: "整形外科・リハビリのクリニックサイト",
    description: "今日の診療時間を自動で表示する機能を付け、スマホでも見やすいように作りました。",
    tech: ["HTML / CSS", "JavaScript"],
    year: 2026,
    image: "images/clinic.png",
    url: "https://shintaro-inokai.github.io/sample-sites/clinic.html",
  },
  {
    title: "間取設計室",
    category: "Web制作",
    summary: "一級建築士事務所のサイト",
    description: "作品の絞り込み、クリックでの拡大表示、お問い合わせフォームの入力チェックを実装しました。",
    tech: ["HTML / CSS", "JavaScript"],
    year: 2026,
    image: "images/madori.png",
    url: "https://shintaro-inokai.github.io/sample-sites/madori.html",
  },
  {
    title: "キザミ",
    category: "Web制作",
    summary: "店舗向け勤怠管理アプリの紹介ページ",
    description: "押して試せる打刻デモと、人数に応じて料金を自動計算する機能を作りました。",
    tech: ["HTML / CSS", "JavaScript"],
    year: 2026,
    image: "images/kizami.png",
    url: "https://shintaro-inokai.github.io/sample-sites/kizami.html",
  },
  {
    title: "炭火焼肉 ひのこ亭",
    category: "Web制作",
    summary: "焼肉店のメニュー・予約サイト",
    description: "お品書きのタブ切り替え、予約内容と合計金額の自動表示、スマホ向けの固定ボタンを実装しました。",
    tech: ["HTML / CSS", "JavaScript"],
    year: 2026,
    image: "images/yakiniku.png",
    url: "https://shintaro-inokai.github.io/sample-sites/yakiniku.html",
  },
  {
    title: "常永 TOKOWA",
    category: "Web制作",
    summary: "国産無垢材の高級家具ブランドサイト",
    description: "木の種類とサイズで変わる値段の計算と、年月による木の色の変化をスライダーで見られる機能を作りました。",
    tech: ["HTML / CSS", "JavaScript"],
    year: 2026,
    image: "images/tokowa.png",
    url: "https://shintaro-inokai.github.io/sample-sites/tokowa.html",
  },

  {
    title: "ツミアゲ",
    category: "アプリ開発",
    summary: "勉強時間を記録するWebアプリ",
    description: "Google Apps Script で制作。勉強時間を記録し、スプレッドシートに保存します。",
    tech: ["Google Apps Script", "JavaScript", "HTML / CSS"],
    year: 2026,
    image: "images/tsumiage.png",
    url: "https://script.google.com/macros/s/AKfycbz1AL067-q2Dk0vEh9Mg4w1sK5nCJqkUT249shULJ6-fvfX11mUsnNiFtfuXPQtfG2v/exec",
  },

   
];