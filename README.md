# 短歌レチタティーヴォ

公開ページ: https://mimorakun.github.io/tanka-recitativo/

有名な短歌16首に、バッハ風のレチタティーヴォと四部合唱コラールをつけた、音の鳴る楽譜ページです。合成音声が言葉を歌い、チェンバロと弦楽合奏が伴奏します。自作の短歌や俳句も、ひらがなで入れると歌になります。

## ファイル

- `index.html` 画面、楽譜の描画、音の合成
- `music.js` 歌と和声のデータ、旋律と四声体の作曲規則
- `voice.js` 歌声の音素データ

ビルドは不要です。3つを同じ場所に置き、`index.html` を開くと動きます。

## 権利表示

- 歌声: HTS Voice "Mei" (Copyright (c) 2009-2013 Nagoya Institute of Technology, Department of Computer Science / MMDAgent Project Team, http://www.mmdagent.jp/)。[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/deed.ja)。`voice.js` はこの音声モデルから生成した音素データを加工したものです。
- 書体: Google Fonts の Shippori Mincho B1、Zen Kaku Gothic New、Noto Music (SIL Open Font License)
