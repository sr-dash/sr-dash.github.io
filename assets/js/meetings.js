// Past conferences and meetings (research page): filter by series, and fold
// all but the newest few. Without this script every meeting is listed.
(function () {
    var list = document.querySelector('.mtg-list');
    if (!list) return;
    var rows = Array.prototype.slice.call(list.querySelectorAll('.mtg'));
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.mtg-filters button'));
    var more = document.querySelector('.mtg-more');
    var limit = parseInt(list.getAttribute('data-limit'), 10) || 5;
    var family = 'all';
    var expanded = false;

    function render() {
        var matching = rows.filter(function (r) {
            return family === 'all' || r.getAttribute('data-family') === family;
        });
        rows.forEach(function (r) { r.hidden = true; });
        matching.forEach(function (r, i) { r.hidden = !expanded && i >= limit; });
        var extra = matching.length - limit;
        more.hidden = extra <= 0;
        more.textContent = expanded ? 'Show fewer' : 'Show ' + extra + ' earlier meeting' + (extra === 1 ? '' : 's');
        more.setAttribute('aria-expanded', String(expanded));
    }

    buttons.forEach(function (b) {
        b.addEventListener('click', function () {
            family = b.getAttribute('data-family');
            buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
            expanded = false;
            render();
        });
    });
    more.addEventListener('click', function () { expanded = !expanded; render(); });
    render();
})();
