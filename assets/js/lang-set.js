// 语言切换链接通过 data-set-lang 标记目标语言
// 使用事件委托, 在链接触发跳转前先记住选择:
// click 覆盖左键与键盘, auxclick 覆盖中键, contextmenu 覆盖右键菜单打开
let rememberLanguage = (event) => {
	let link = event.target.closest("[data-set-lang]")
	if (!link) {
		return
	}

	try {
		localStorage.setItem("lang", link.dataset.setLang)
	} catch (error) {
		// localStorage 不可用时忽略
	}
}

document.addEventListener("click", rememberLanguage)
document.addEventListener("auxclick", rememberLanguage)
document.addEventListener("contextmenu", rememberLanguage)
