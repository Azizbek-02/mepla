fetch('./navbar/navbar.html')
.then(res => res.text())
.then(html => {
    document.getElementById('navbar').innerHTML = html;
});
fetch('./hero/hero.html')
.then(res => res.text())
.then(html => {
    document.getElementById('hero').innerHTML = html;
});