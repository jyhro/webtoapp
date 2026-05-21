const webUrl ='https://facebook.com'

window.addEventListener('DOMContentLoaded', () => {
	if (webUrl && webUrl.trim().length > 0) {
		window.location.replace(webUrl)
		return
	}

	document.body.innerHTML =
		'<main style="font-family: system-ui; padding: 24px;">' +
		'<h1>Missing VITE_WEB_URL</h1>' +
		'<p>Set VITE_WEB_URL in your .env file to load the hybrid web page.</p>' +
		'</main>'
})
