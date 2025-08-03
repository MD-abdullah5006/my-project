document.getElementById('search-btn').addEventListener('click', function() {
    var query = document.getElementById('search-input').value;
    if (query) {
        window.location.href = 'https://www.google.com/search?q=' + encodeURIComponent(query);
    }
});