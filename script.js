// TABS
const tabsBtns = document.querySelectorAll(".tabs__nav button");
const tabsItem = document.querySelectorAll(".tabs__item");

// Функция скрытия табов и убирает active у кнопки
function hideTabs() {
    tabsItem.forEach(item => item.classList.add("hide"));
    tabsBtns.forEach(item => item.classList.remove("active"));
}

// Ф-я показывает переданный номер таба и делает соответствующую ему кнопку активной
function showTab(index) {
    tabsItem[index].classList.remove("hide");
    tabsBtns[index].classList.add("active");
}

hideTabs();
showTab(0);

tabsBtns.forEach((btn, index) => btn.addEventListener("click", () => {
    hideTabs();
    showTab(index);
}))

// Anchors
const Anchors = document.querySelectorAll(".header__list-item");

Anchors.forEach(anc => {
    anc.addEventListener("click", function(event){
        event.preventDefault();

        const id = anc.getAttribute("href");
        const elem = document.querySelector(id);
        
        window.scroll({
            top: elem.offsetTop -80,
            behavior: 'smooth'
        });

    });
});