// Description: Return to the referring Search or Browse view, never an earlier unrelated visit.
(function () {
    "use strict";
    // Resolve the two permitted addresses within this installation.
    var var_c60b96ee_browse_obj = new URL("../regular-pages/browse.html", location.href);
    var var_c60b96ee_search_obj = new URL("../regular-pages/search.html", location.href);
    // Compare complete paths without filters or fragments.
    function fun_c60b96ee_catalog(var_c60b96ee_address_str) {
        // Ignore missing referrers and invalid fragments.
        try {
            var var_c60b96ee_page_obj = new URL(var_c60b96ee_address_str);
            // Ignore only the view settings for the comparison.
            var_c60b96ee_page_obj.search = "";
            var_c60b96ee_page_obj.hash = "";
            // Only permit this site's own listing pages.
            return var_c60b96ee_page_obj.href === var_c60b96ee_browse_obj.href ||
                var_c60b96ee_page_obj.href === var_c60b96ee_search_obj.href;
        } catch (var_c60b96ee_error_obj) {
            return false;
        }
    }
    // Local file previews have no HTTP referrer. Carry the listing on the clicked link only.
    var var_c60b96ee_local_boo = location.protocol === "file:";
    if (fun_c60b96ee_catalog(location.href) === true) {
        // Preserve ordinary links and clean addresses on web servers.
        if (var_c60b96ee_local_boo === true) {
            // Limit this fallback to the links inside result cards.
            for (var var_c60b96ee_link_obj of document.querySelectorAll(".item_entry_name a, .item_entry_destination")) {
                var_c60b96ee_link_obj.hash = "swg-from=" + encodeURIComponent(location.href);
            }
        }
        return;
    }
    // Regular pages and widgets have no detail menu.
    var var_c60b96ee_menu_obj = document.querySelector("#browse_controls_holder.detail_menu");
    if (var_c60b96ee_menu_obj === null) { return; }
    // Use the immediately referring URL, with its query intact.
    var var_c60b96ee_from_str = document.referrer;
    if (var_c60b96ee_local_boo === true && location.hash.startsWith("#swg-from=")) {
        // Read and remove the temporary file preview marker.
        var_c60b96ee_from_str = new URLSearchParams(location.hash.slice(1)).get("swg-from");
        history.replaceState(history.state, "", location.href.split("#")[0]);
    }
    // Direct visits must not produce a Return button.
    if (fun_c60b96ee_catalog(var_c60b96ee_from_str) === false) { return; }
    // Append a normal link to the original filtered and paginated view.
    var var_c60b96ee_return_obj = document.createElement("a");
    var_c60b96ee_return_obj.id = "browse_return";
    var_c60b96ee_return_obj.href = var_c60b96ee_from_str;
    var_c60b96ee_return_obj.textContent = "Return";
    var_c60b96ee_menu_obj.appendChild(var_c60b96ee_return_obj);
}());
