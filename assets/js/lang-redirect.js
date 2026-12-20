;(() => {
	// 选择函数
	let langChoose = (value) =>
		value?.toLowerCase()?.startsWith("zh") ? "zh" : "en"

	// 读取上次手动选择的语言
	let savedLang = (() => {
		try {
			return localStorage.getItem("lang")
		} catch (error) {
			// 忽略异常, 回退到浏览器语言
			return null
		}
	})()

	// 检测浏览器语言
	let browserLang = (navigator.languages && navigator.languages[0]) ||
		navigator.language || "en"

	// 最终语言
	let lang = langChoose(savedLang || browserLang)

	// 跳转到对应语言的菜单页
	window.location.replace(`/${lang}/menu`)
})()
