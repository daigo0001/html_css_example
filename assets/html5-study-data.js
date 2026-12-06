export const topics = [
  {
    id: 'web', title: 'Webの基礎知識', icon: 'globe', reference: 'html-meta',
    points: [
      'HTTPSは、HTTPの通信をTLSで保護する。HTTPのステータスコードはサーバーの応答結果を表す。',
      'HTML文書の先頭に <!doctype html> を書くと、通常は標準モードで表示される。lang は文書の主言語を指定する。',
      '相対URLは文書の基準URLをもとに解決される。../ は一つ上の階層を表す。',
    ],
    example: '日本語のHTML文書の骨組み',
    code: `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <title>学習ノート</title>
</head>
<body>ここにページの内容を書く</body>
</html>`,
    questions: [
      {
        id: 'not-found', prompt: '存在しないページのURLにアクセスしたとき、通常返すHTTPステータスコードは？',
        options: ['200 OK', '301 Moved Permanently', '404 Not Found', '500 Internal Server Error'], correct: 2,
        explanation: '404は要求されたリソースが見つからない場合の応答です。301は恒久的な移動、500はサーバー内部のエラーを示します。',
      },
      {
        id: 'doctype', prompt: 'HTML文書の先頭に書く <!doctype html> の主な役割は？',
        options: ['ブラウザーに標準モードで表示させる', '文字コードをUTF-8にする', '文書の主言語を指定する', '外部のCSSを読み込む'], correct: 0,
        explanation: 'DOCTYPE宣言は、ブラウザーが互換モードに入るのを防ぎます。文字コードは meta charset、主言語は html 要素の lang 属性で指定します。',
      },
      {
        id: 'relative-url', prompt: '基準URLが https://example.com/guide/start.html のとき、../help.html が指すURLは？',
        options: ['https://example.com/guide/help.html', 'https://example.com/guide/start.html/help.html', 'https://example.com/help.html', 'https://example.com/guide/../guide/help.html'], correct: 2,
        explanation: '現在のディレクトリーは /guide/ です。../ で一つ上の / に移動するため、/help.html を指します。',
      },
      {
        id: 'head-method', prompt: 'GET で取得できるリソースのレスポンスヘッダーを、本文を受け取らずに確認するHTTPメソッドは？',
        options: ['POST', 'HEAD', 'PUT', 'DELETE'], correct: 1,
        explanation: 'HEAD は、GET の応答と同様のヘッダーを返し、本文を送りません。たとえばダウンロード前に、サーバーが示す Content-Length の値を調べるのに使えます。',
      },
      {
        id: 'not-modified', prompt: 'ブラウザーが If-None-Match を付けて GET し、手元のキャッシュに対応する ETag が現在も一致した。キャッシュを再利用できることを示す応答は？',
        options: ['200 OK', '204 No Content', '301 Moved Permanently', '304 Not Modified'], correct: 3,
        explanation: '304 は、条件付きリクエストでキャッシュ済みの表現を引き続き使えることを示します。この応答にはリソースの本文が含まれません。',
      },
      {
        id: 'cache-age', prompt: 'Cache-Control: max-age=600 の 600 は何を表す？',
        options: ['応答を新鮮とみなせる期間（秒）', 'リクエストのタイムアウト（ミリ秒）', '応答を保存できる最大容量（バイト）', 'キャッシュを使える最大回数'], correct: 0,
        explanation: 'max-age は秒単位の鮮度期間です。応答の経過時間が600秒に達すると古くなり、通常は再検証が必要です。',
      },
      {
        id: 'character-reference', prompt: 'HTMLコード内で &amp; と書いた場合、通常の本文に表示される文字は？',
        options: ['<', '>', '&', '©'], correct: 2,
        explanation: '&amp; はアンパサンド（&）の文字参照です。< は &lt;、> は &gt; で書けます。',
      },
      {
        id: 'external-stylesheet', prompt: 'HTMLの head 内で、外部ファイル style.css をスタイルシートとして読み込む記述は？',
        options: ['<style src="style.css"></style>', '<link rel="icon" href="style.css">', '<meta name="stylesheet" content="style.css">', '<link rel="stylesheet" href="style.css">'], correct: 3,
        explanation: 'link の rel="stylesheet" は、参照するリソースをスタイルシートとして扱う指定です。ファイルのURLは href に書きます。',
      },
      {
        id: 'same-origin', prompt: 'https://example.com/guide と同じオリジンに属するURLは？',
        options: ['http://example.com/guide', 'https://example.com/news', 'https://www.example.com/guide', 'https://example.com:8443/guide'], correct: 1,
        explanation: 'オリジンはスキーム、ホスト、ポートで決まります。パスだけが違う /news は、/guide と同じオリジンです。',
      },
      {
        id: 'dns', prompt: 'ブラウザーが example.com の接続先IPアドレスを名前から調べるために使う仕組みは？',
        options: ['DNS', 'TLS', 'HTTP Cookie', 'Web Storage'], correct: 0,
        explanation: 'DNS の名前解決によって、ドメイン名に対応するIPアドレスなどの情報を取得できます。',
      },
    ],
  },
  {
    id: 'css', title: 'CSS', icon: 'type', reference: 'css-box-sizing',
    points: [
      '詳細度を比べる場面では、IDセレクターはクラスセレクターより優先される。オリジン、重要度、カスケードレイヤーなどは先に判定される。',
      'box-sizing: border-box では、指定した幅や高さにパディングと枠線が含まれる。',
      'Flexboxでは、justify-content が主軸、align-items が交差軸の配置を調整する。',
    ],
    example: '枠線と余白を含めて幅を指定する',
    code: `.card {
  box-sizing: border-box;
  width: 240px;
  padding: 16px;
  border: 1px solid;
}`,
    questions: [
      {
        id: 'specificity', prompt: '同じカスケードレイヤー内にある通常の作者スタイルで、適用対象が同じ場合、最も詳細度が高いセレクターは？',
        options: ['p', '.note', 'p.note', '#message'], correct: 3,
        explanation: 'IDの数がクラスや要素の数より先に比較されます。p.note は要素とクラスを組み合わせていますが、IDを持つ #message のほうが詳細度は高くなります。',
      },
      {
        id: 'box-sizing', prompt: 'width: 240px、padding: 16px、border: 1px solid、box-sizing: border-box のボックスで、枠線の外側までの幅は？',
        options: ['206px', '240px', '272px', '274px'], correct: 1,
        explanation: 'border-box では幅の指定に左右のパディングと枠線が含まれます。内容の幅は 240 − 32 − 2 = 206px です。',
      },
      {
        id: 'flex-axis', prompt: 'Flexboxで、主軸に沿ってアイテム間の余白を配分するプロパティは？',
        options: ['justify-content', 'align-items', 'flex-direction', 'box-sizing'], correct: 0,
        explanation: 'justify-content は主軸の余白を配分します。主軸の方向は flex-direction で決まります。',
      },
      {
        id: 'child-combinator', prompt: '.menu の直下にある li だけに一致するセレクターは？',
        options: ['.menu li', '.menu + li', '.menu > li', '.menu ~ li'], correct: 2,
        explanation: '> は子結合子で、直接の子要素に一致します。空白でつなぐ子孫結合子は、さらに深い階層の li にも一致します。',
      },
      {
        id: 'source-order', prompt: '同じスタイルシートで .note { color: red; } の後に .note { color: blue; } がある。同じレイヤー内で他の宣言が影響しないとき、文字色は？',
        options: ['青', '赤', '親要素の文字色', 'ブラウザーの既定色'], correct: 0,
        explanation: 'オリジン、重要度、詳細度などに差がなく、他の条件も同じなら、後に書かれた宣言が優先されます。',
      },
      {
        id: 'grid-gap', prompt: 'CSS Grid で列の間だけに 16px の余白を入れるには？',
        options: ['gap: 16px', 'row-gap: 16px', 'padding-inline: 16px', 'column-gap: 16px'], correct: 3,
        explanation: 'column-gap は列の間隔です。row-gap は行の間隔で、gap に値を一つだけ指定すると行と列の両方に適用されます。',
      },
      {
        id: 'css-inheritance', prompt: '子要素に指定がない場合に、通常は親要素から継承されるCSSプロパティは？',
        options: ['margin', 'color', 'border', 'padding'], correct: 1,
        explanation: 'color は継承されるため、親の文字色が子にも適用されます。margin、border、padding は既定では継承されません。',
      },
      {
        id: 'absolute-position', prompt: 'position: absolute の子要素を、通常のブロック要素 .card の内側を基準に配置したい。.card に追加する指定は？',
        options: ['position: static', 'display: block', 'position: relative', 'overflow: hidden'], correct: 2,
        explanation: '.card に position: relative を指定すると、絶対配置された子の基準にできます。.card 自身は通常の文書の流れに残ります。',
      },
      {
        id: 'transition-duration', prompt: 'ホバーで色が変わるとき、色の変化にかかる時間を 200ms に設定するCSSプロパティは？',
        options: ['transition-delay', 'transition-property', 'transition-timing-function', 'transition-duration'], correct: 3,
        explanation: 'transition-duration が変化の所要時間を指定します。transition-delay は、変化を始めるまでの待ち時間です。',
      },
      {
        id: 'css-variable', prompt: 'カスタムプロパティ --accent を背景色に使い、未定義の場合は navy にする書き方は？',
        options: ['background-color: var(--accent, navy);', 'background-color: --accent(navy);', 'background-color: attr(--accent, navy);', 'background-color: var(navy, --accent);'], correct: 0,
        explanation: 'var() の第1引数はカスタムプロパティ名です。参照先が未定義の場合は、第2引数の代替値が使われます。',
      },
    ],
  },
  {
    id: 'elements', title: 'HTMLの要素', icon: 'code', reference: 'html-label',
    points: [
      'nav は主要なナビゲーションのまとまり、main はページの主要コンテンツを表す。',
      'フォームの label の for を入力欄の id に合わせると、ラベルと入力欄を関連付けられる。',
      'video の字幕など、時刻に対応するテキストには track を使える。',
    ],
    example: '入力欄とラベルを関連付ける',
    code: `<label for="email">メールアドレス</label>
<input id="email" name="email" type="email">`,
    questions: [
      {
        id: 'navigation', prompt: 'サイトの主要なナビゲーションリンクをまとめる要素として適切なのは？',
        options: ['main', 'nav', 'article', 'aside'], correct: 1,
        explanation: 'nav は主要なナビゲーションの区画を表します。main はページの主要コンテンツを表します。',
      },
      {
        id: 'label-for', prompt: '別々に配置した label と input を明示的に関連付けるには？',
        options: ['label の id と input の name を一致させる', 'label の name と input の id を一致させる', 'label の文字と input の placeholder を一致させる', 'label の for と input の id を一致させる'], correct: 3,
        explanation: 'label の for には対象の入力欄の id を指定します。ラベルを操作すると入力欄にフォーカスでき、支援技術にも入力欄の名前が伝わります。',
      },
      {
        id: 'media-track', prompt: 'video に WebVTT 形式の字幕ファイルを関連付ける要素は？',
        options: ['track', 'source', 'figcaption', 'caption'], correct: 0,
        explanation: 'track は字幕などのテキストトラックを追加します。source は動画や音声そのものの候補を指定する要素です。',
      },
      {
        id: 'article-element', prompt: 'ニュース一覧の各項目に、単独でも意味が通る記事本文を載せる。記事ごとに囲むのに適した要素は？',
        options: ['nav', 'article', 'header', 'aside'], correct: 1,
        explanation: 'article は、記事や投稿など、独立して配布・再利用できる内容を表す区画です。',
      },
      {
        id: 'decorative-image', prompt: 'リンクやボタンに含まれず、情報も伝えない飾りの画像を img で置く。代替テキストの指定として適切なのは？',
        options: ['alt="画像"', 'alt="decorative.jpg"', 'title="飾り" のみを指定する', 'alt=""'], correct: 3,
        explanation: '空の alt は、画像に読み上げるべき情報がないことを伝えます。alt 自体を省くと、支援技術がファイル名などを読み上げる場合があります。',
      },
      {
        id: 'required-field', prompt: '通常のフォーム送信時に、空欄のテキスト入力をブラウザーの標準検証で止める属性は？',
        options: ['required', 'readonly', 'placeholder', 'autocomplete'], correct: 0,
        explanation: 'required を指定した入力欄は、値が空だと通常のフォーム送信時に検証エラーになります。',
      },
      {
        id: 'form-field-name', prompt: '<input id="search" name="q" value="css"> をフォームで送るとき、値 css の項目名は？',
        options: ['search', 'css', 'q', 'input'], correct: 2,
        explanation: '通常のフォーム送信では name が項目名になります。この例では q=css が送られます。',
      },
      {
        id: 'details-boolean', prompt: 'ブラウザーで <details open="false"> を初期表示すると、開閉状態はどうなる？',
        options: ['常に閉じた状態になる', '開いた状態になる', 'summary があると例外が発生する', 'details の内容は読み込まれない'], correct: 1,
        explanation: 'open は論理属性です。ブラウザーは値が "false" でも属性があれば開いて表示します。初期状態を閉じるには open 属性を外します。',
      },
      {
        id: 'table-column-heading', prompt: '表の先頭行にある見出しセルを、その列のデータセルの見出しとして明示する書き方は？',
        options: ['<td scope="col">', '<th scope="row">', '<caption scope="col">', '<th scope="col">'], correct: 3,
        explanation: 'th は見出しセルで、scope="col" は列の見出しを表します。scope="row" は行の見出しに使います。',
      },
      {
        id: 'video-controls', prompt: 'video 要素に、ブラウザー標準の再生・停止などの操作ボタンを表示する属性は？',
        options: ['controls', 'autoplay', 'poster', 'muted'], correct: 0,
        explanation: 'controls を指定すると標準の操作UIが表示されます。poster は動画の再生前に表示する画像を指定する属性です。',
      },
    ],
  },
  {
    id: 'responsive', title: 'レスポンシブWebデザイン', icon: 'layout', reference: 'html-meta',
    points: [
      'viewport の width=device-width を使い、モバイルでレイアウトビューポートの幅をデバイスの幅に合わせる。',
      '@media (min-width: 48rem) は、ビューポートの幅が指定値以上のときにスタイルを適用する。',
      '画像に max-width: 100% と height: auto を指定すると、親要素の幅に収めながら縦横比を保てる。',
    ],
    example: '狭い画面を1列から始め、広い画面を2列にする',
    code: `.cards { display: grid; gap: 1rem; }
@media (min-width: 48rem) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}`,
    questions: [
      {
        id: 'viewport', prompt: 'モバイルでレイアウトビューポートの幅をデバイスの幅に合わせる指定は？',
        options: ['<meta charset="utf-8">', '<meta name="viewport" content="width=device-width">', '<meta name="description" content="device-width">', '<html lang="ja">'], correct: 1,
        explanation: 'meta name="viewport" の content に width=device-width を指定します。その上でメディアクエリや柔軟な幅を使ってレイアウトを調整します。',
      },
      {
        id: 'media-width', prompt: '@media (min-width: 768px) の条件に当てはまるビューポートの幅は？',
        options: ['767px以下', '768px未満', '768px以上', '769px以上'], correct: 2,
        explanation: 'min-width は指定した幅を含む下限です。ビューポートがちょうど768pxの場合も適用されます。',
      },
      {
        id: 'fluid-image', prompt: '画像を親要素の幅に収めつつ、小さな画像を拡大せず、縦横比を保つ指定は？',
        options: ['width: 100%; height: 100%;', 'min-width: 100%; height: auto;', 'width: 100%; height: 240px;', 'max-width: 100%; height: auto;'], correct: 3,
        explanation: 'max-width: 100% は画像が親の幅を超える場合に幅を抑えます。height: auto は画像の本来の縦横比を保ちます。',
      },
      {
        id: 'print-media', prompt: '印刷と印刷プレビューでだけ適用するCSSをまとめるメディアクエリは？',
        options: ['@media print', '@media screen', '@media all', '@media (orientation: portrait)'], correct: 0,
        explanation: 'print は印刷用のメディアタイプです。たとえば印刷時に操作ボタンを隠したり、紙面に合わせて余白を調整したりできます。',
      },
      {
        id: 'media-orientation', prompt: 'ビューポートの幅が高さより大きいときに一致するメディア条件は？',
        options: ['(orientation: portrait)', '(min-resolution: 1dppx)', '(orientation: landscape)', '(hover: hover)'], correct: 2,
        explanation: 'landscape は表示領域の幅が高さを上回るときに一致します。条件が参照するのはビューポートの寸法です。',
      },
      {
        id: 'media-and', prompt: '@media screen and (min-width: 800px) に一致するのは？',
        options: ['幅1000pxの印刷プレビュー', 'ビューポートの幅が800pxの画面', 'ビューポートの幅が600pxの画面', '印刷と画面の両方で、ビューポートの幅に関係なく一致する'], correct: 1,
        explanation: 'and でつないだ条件はすべて成立する必要があります。ここではメディアタイプが screen で、ビューポートの幅が800px以上の場合に適用されます。',
      },
      {
        id: 'viewport-unit', prompt: '標準的なデスクトップ表示でビューポートの幅が 800 CSS px の場合、50vw は何 CSS px？',
        options: ['50px', '80px', '160px', '400px'], correct: 3,
        explanation: '1vw はビューポート幅の100分の1です。幅が800 CSS pxなら、50vw はその半分の400 CSS pxになります。',
      },
      {
        id: 'responsive-sizes', prompt: 'img の srcset に 480w、960w のような幅の候補を書く場合、レイアウト条件ごとの画像の表示予定幅をブラウザーに伝える属性は？',
        options: ['width', 'media', 'sizes', 'loading'], correct: 2,
        explanation: 'sizes は、条件ごとに画像がレイアウトで占める予定の幅を示します。ブラウザーはその幅と画面の画素密度などを考慮して srcset の候補を選びます。',
      },
      {
        id: 'art-direction', prompt: '狭い画面には人物をアップにした写真、広い画面には背景も写った写真を表示したい。条件ごとに構図を切り替えられる書き方は？',
        options: ['picture の中に media を指定した source と予備の img を置く', '同じ img に loading="lazy" を指定する', 'figure に width 属性を付ける', 'img の alt に2枚の画像ファイル名を書く'], correct: 0,
        explanation: 'picture 内の source に media 条件を指定すると、条件ごとに別の画像を候補にできます。最後の img は予備の画像と代替テキストを指定します。',
      },
      {
        id: 'media-resolution', prompt: '画素密度が 2dppx 以上の環境にスタイルを適用するメディア条件は？',
        options: ['(min-width: 2px)', '(min-resolution: 2dppx)', '(max-resolution: 2dppx)', '(min-height: 2px)'], correct: 1,
        explanation: 'resolution は出力先の画素密度を表し、dppx は1 CSS ピクセルあたりのドット数を表します。min-resolution で下限を指定します。',
      },
    ],
  },
  {
    id: 'api', title: 'APIの基礎知識', icon: 'sparkles',
    points: [
      'Web Storageの localStorage は同一オリジンのデータを通常は再起動後も保持する。sessionStorage はタブのセッション単位で使う。',
      'Geolocation API は現在地を取得できる。利用にはユーザーの許可とセキュアコンテキストが必要。',
      'Canvas API はスクリプトで図形や画像を描画する。WebSocket は接続を維持して双方向に通信する。',
    ],
    example: 'Canvas APIで四角形を描く',
    code: `// <canvas id="drawing"> を取得して描画する
const canvas = document.querySelector('#drawing');
const context = canvas.getContext('2d');
context.fillRect(10, 10, 120, 60);`,
    questions: [
      {
        id: 'storage', prompt: '同じオリジンで、ブラウザーを閉じた後も通常は残る文字列の設定値を保存する仕組みは？',
        options: ['sessionStorage', 'Canvas API', 'localStorage', 'Geolocation API'], correct: 2,
        explanation: 'localStorage は通常、ブラウザーを再起動しても残ります。設定や利用環境によって消去されることがあります。',
      },
      {
        id: 'geolocation', prompt: 'ユーザーの許可を得て、ブラウザーから現在地を取得するために使うAPIは？',
        options: ['Geolocation API', 'Canvas API', 'Web Storage API', 'History API'], correct: 0,
        explanation: 'Geolocation API の getCurrentPosition() などで取得できます。通常はHTTPSなどのセキュアコンテキストで利用します。',
      },
      {
        id: 'websocket', prompt: '接続を維持し、クライアントとサーバーの双方がメッセージを送れる仕組みは？',
        options: ['Canvas API', 'WebSocket', 'Web Storage API', 'History API'], correct: 1,
        explanation: 'WebSocket は一度確立した接続で双方向にメッセージを送れます。チャットやリアルタイムの更新に使われます。',
      },
      {
        id: 'canvas-clear', prompt: 'Canvas の 2D コンテキストで、指定した長方形の中を透明に戻すメソッドは？',
        options: ['fillRect()', 'strokeRect()', 'drawImage()', 'clearRect()'], correct: 3,
        explanation: 'clearRect(x, y, 幅, 高さ) は指定した範囲を消去します。fillRect() は範囲を塗りつぶし、strokeRect() は輪郭を描きます。',
      },
      {
        id: 'pointer-events', prompt: 'マウス・タッチ・ペンの操作を共通のイベントで扱いたい。押し始めを受け取るイベントは？',
        options: ['mousedown', 'pointerdown', 'touchstart', 'keydown'], correct: 1,
        explanation: 'Pointer Events の pointerdown は、マウス、タッチ、ペンなどのポインティングデバイスの押下や接触の開始をまとめて扱えます。',
      },
      {
        id: 'indexed-db', prompt: 'ブラウザー内に多数の構造化データを保存し、インデックスで検索したい。適したAPIは？',
        options: ['IndexedDB', 'localStorage', 'Geolocation API', 'WebSocket'], correct: 0,
        explanation: 'IndexedDB はブラウザー内のデータベースです。構造化データを格納でき、インデックスによる検索やトランザクションをサポートします。',
      },
      {
        id: 'service-worker', prompt: '制御下にあるページのリクエストを処理し、オフライン時にキャッシュ済みの応答を返す仕組みとして適したものは？',
        options: ['Web Storage', 'Geolocation API', 'Service Worker', 'WebSocket'], correct: 2,
        explanation: 'Service Worker は、制御下のページが出すリクエストを fetch イベントで処理できます。キャッシュに保存した応答を返すことで、オフライン表示を実装できます。',
      },
      {
        id: 'fetch-response', prompt: 'fetch() のリクエストにサーバーが通常の HTTP 404 応答を返した。エラーを判定する方法は？',
        options: ['catch だけで404を検出できる', '受け取った Response の ok や status を調べる', 'レスポンスの本文が必ず null になるのでそれを調べる', 'リクエスト先のURLから404を判定する'], correct: 1,
        explanation: '通常の HTTP 404 応答では fetch() の Promise は Response で履行されます。Response.ok は false になり、Response.status から404を確認できます。',
      },
      {
        id: 'server-events', prompt: 'サーバーからブラウザーにニュース速報を継続的に送りたい。クライアント側で EventSource を使う仕組みは？',
        options: ['Web Storage', 'WebRTC', 'WebSocket', 'Server-Sent Events'], correct: 3,
        explanation: 'Server-Sent Events を使うと、サーバーからブラウザーに一方向でイベントを配信できます。ブラウザー側は EventSource で購読します。',
      },
      {
        id: 'web-worker', prompt: '大量のデータの集計をメインスレッドから外し、集計結果をメッセージで受け取りたい。適した仕組みは？',
        options: ['Web Workers', 'sessionStorage', 'Intersection Observer', 'History API'], correct: 0,
        explanation: 'Web Workers はJavaScriptを別のスレッドで動かせます。メインスレッドと Worker は postMessage() で結果などをやり取りできます。',
      },
    ],
  },
];
