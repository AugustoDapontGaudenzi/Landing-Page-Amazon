

class Header extends HTMLElement {
    connectedCallback(){
        fetch("./Components/header/index.html")
        .then(response => response.text())
        .then(data => {
            this.innerHTML = data
        })
    }
}

class Nav extends HTMLElement {
    connectedCallback(){
        fetch("./Components/nav/index.html")
        .then(response => response.text())
        .then(data => {
            this.innerHTML = data
        })
    }
}

class Footer extends HTMLElement {
    connectedCallback(){
        fetch("./Components/footer/index.html")
        .then(response => response.text())
        .then(data => {
            this.innerHTML = data
        })
    }
}



customElements.define("site-header", Header)
customElements.define("site-nav", Nav)
customElements.define("site-footer", Footer)