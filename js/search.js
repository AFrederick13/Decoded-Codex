// Pagefind search initialization script
function initSearch() {

    // Check if PagefindUI is available
    if (typeof PagefindUI === 'undefined') return;

    // Check if the search container exists
    const searchContainer = document.querySelector("#search");
    if (!searchContainer) return;

    // Initialize PagefindUI
    new PagefindUI({
        element: "#search",
        showSubResults: true
    });

    // Ensure the generated form has an id and name for DevTools/accessibility compliance
    const form = searchContainer.querySelector('form');
    if (form) {
        if (!form.id) form.id = 'pagefind-search-form';
        if (!form.name) form.name = 'search-form';
        form.setAttribute('autocomplete', 'off');
    }


    // Auto-scroll search into view when focused or typed into
    const searchInput = searchContainer.querySelector('.pagefind-ui__search-input');
    if (searchInput) {
        // Ensure the search input has an id and name for DevTools/accessibility compliance
        if (!searchInput.id) searchInput.id = 'pagefind-search-input';
        if (!searchInput.name) searchInput.name = 'q';
        // Prevent the browser's native form-history autocomplete popup
        searchInput.setAttribute('autocomplete', 'off');

        const scrollToSearch = () => {
            // Delay accounts for mobile keyboard open animation (~300ms)
            setTimeout(() => {
                searchContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 300);
        };

        // Scroll when the user taps into the bar
        searchInput.addEventListener('focus', scrollToSearch);

        // Also trigger on the first keystroke in case the viewport shifted
        searchInput.addEventListener('input', () => {
            if (searchInput.value.length === 1) {
                scrollToSearch();
            }
        });
    }
    

    // Make the entire search result card clickable while preserving native link
    // behavior (right-click, middle-click, modifier keys, sub-result links) and text selection.
    searchContainer.addEventListener('click', (e) => {
        // Ignore non-primary clicks or modifier-key clicks (e.g. open in new tab).
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

        // Let the browser handle clicks directly on any link (title or sub-result).
        if (e.target.closest('a')) return;

        // Don't navigate if the user dragged to select text.
        const selection = window.getSelection();
        if (selection && selection.toString().length > 0) return;

        const resultElement = e.target.closest('.pagefind-ui__result');
        if (resultElement) {
            const link = resultElement.querySelector('a');
            if (link) window.location.href = link.href;
        }
    });
}

/**
 * Initialize when the DOM is ready. 
 * Since the script is deferred, it usually runs after parsing, 
 * but this check ensures safety.
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearch);
} else {
    initSearch();
}