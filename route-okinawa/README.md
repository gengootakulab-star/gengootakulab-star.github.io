# 沖縄ルートナビ

公開URL: https://gengootakulab-star.github.io/route-okinawa/ (検索には出ないよう `noindex` 付き。サイトのツール一覧にも載せていない)

沖縄本島 中南部〜那覇の渋滞・取締り重点区間・自分の投稿を見ながら、最適なルートを選ぶための静的ウェブアプリ(`index.html` 1ファイル完結)。

## 構成

- ルート・渋滞: Google Routes API(`directions/v2:computeRoutes`、`TRAFFIC_AWARE`、代替ルートあり、`TRAFFIC_ON_POLYLINE`)をブラウザから直接呼ぶ
- 地図: Google Maps JavaScript API + `TrafficLayer`、`geometry` ライブラリ
- APIキー: 画面で入力し localStorage(`apikey`)に保存
- 取締り重点区間: 沖縄県警「速度取締り指針」から手入力した固定データ(`ZONES`、9区間、座標はおおよそ)
- 投稿: 地図をタップして記録(取締り2時間・渋滞3時間・事故3時間・工事7日で消える)。localStorage(`reports`)のみ、共有なし
- 工事・規制: 公式サイトへのリンク(JARTIC、iHighway、沖縄総合事務局)

## APIキーの設定(必須)

1. Google Cloud で「Maps JavaScript API」と「Routes API」を有効化
2. キーの制限: アプリケーション制限=HTTPリファラー `https://gengootakulab-star.github.io/route-okinawa/*`、API制限=上の2つのみ
3. 予算アラートと、各APIの1日あたりの割り当て上限を設定

## 確認済み・未確認

- 確認済み(Google APIをスタブにしたヘッドレスブラウザで): 画面表示、ルート一覧の並び替え、渋滞距離の集計、取締り区間の通過判定と重点時間帯の警告、投稿と投稿のルート判定、出発時刻の指定
- 未確認: 本物のGoogle APIとの通信(CORSで fetch が通るか、代替ルートが返るか)。実機で確認する

## 引き継ぎ版からの修正点

- 取締り区間の判定前にルートを約40m間隔に細かくした(Google のポリラインは直線区間で点が数百m離れ、通過を見逃していた)
- 投稿モードで、ルート線や取締り区間の上をタップしても投稿できるようにした(以前は線がタップを吸収していた)
- 地図の読み込み前に検索ボタンを押したときのエラーを防いだ
- APIキーが拒否されたとき(`gm_authFailure`)にメッセージを出すようにした
- スクリプトの二重読み込みを防いだ、投稿モード中はボタンを赤くした

## 次にやること

1. APIキーを作って実機で動作確認(中城村→那覇の通勤ルートなど)
2. 取締り区間の座標を実際の道路に合わせる
3. 県警サイトで最新の取締り指針を確認して `ZONES` を更新(浦添署はH26と古い。豊見城・与那原・うるま等も追加検討)
4. (任意)投稿を共有するなら Firebase / Supabase などを追加
5. (任意)国交省の交通量API(JARTIC経由)を補助情報に
6. `google.maps.Marker` は非推奨。将来 `AdvancedMarkerElement` に移行(Map ID が必要)

## 安全面

飲酒検問を避ける用途は想定しない。運転中は操作せず、出発前の確認と助手席の人の投稿を前提にする。
