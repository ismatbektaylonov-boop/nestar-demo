import { Head, Html, Main, NextScript } from 'next/document'

export default function Document() {
	console.log('DOCUMENT - PAGES ROUTER')
	return (
		<Html lang='en'>
			<Head>
				<link rel='icon' href='/favicon.ico' />
			</Head>
			<body>
				<Main />
				<NextScript />
			</body>
		</Html>
	)
}
