// 语言切换链接通过 data-set-lang 标记目标语言
// 使用事件委托, 点击后先记住选择, 再交给链接自身完成跳转。
document.addEventListener("click", (event) => {
	let link = event.target.closest("[data-set-lang]")
	if (!link) {
		return
	}

	try {
		localStorage.setItem("lang", link.dataset.setLang)
	} catch (error) {
		// localStorage 不可用时忽略
	}
})
