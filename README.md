# 鈴木敬将(Suzuki Takamasa)

CV Page: ([JP](index.md)/[EN](index_en.md))

## PDFの自動更新

`master`へのpush、またはGitHub Actionsの手動実行（Run workflow）のたびに、
`index.md`と`index_en.md`を`md-to-pdf`でA4のPDFへ変換します。
生成に失敗した場合はPagesのデプロイも停止します。

- 公開先: [日本語PDF](https://fishundergraduate.github.io/CV/index.pdf) / [English PDF](https://fishundergraduate.github.io/CV/index_en.pdf)
- 各実行のActions画面からも`cv-pdfs`アーティファクトをダウンロードできます。
- PDFはビルド時に生成し、リポジトリへ自動コミットしません。
- 変換対象は日英のCVのみです。技術ノートや非公開ファイルは対象外です。

ローカルで生成する場合（Node.js 24と日本語フォントが必要）:

```sh
npm ci
npx puppeteer browsers install chrome
npm run build:pdf
```

日本語フォントはNoto Sans CJK JPを推奨します。Ubuntuでは
`sudo apt-get install fonts-noto-cjk`で導入できます。
印刷スタイルは`.github/pdf/print.css`、用紙設定などは
`.github/pdf/config.cjs`で調整できます。
