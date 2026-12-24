// Description: Restore filters from the address and reveal the matching slice of the embedded catalogue.
// Description: Split a string into normalized searchable terms.
function fun_d574ee48_words(var_d574ee48_text_str) {
    // Split Unicode names and descriptions into words.
    return var_d574ee48_text_str.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
}

// Description: Read a positive, bounded integer or use the configured default.
function fun_d574ee48_positive(var_d574ee48_value_str, var_d574ee48_fallback_num) {
    // Validate the integer spelling and range.
    if (/^[1-9][0-9]{0,7}$/.test(var_d574ee48_value_str) === true) {
        // Reject fractions, zero and non-numeric strings.
        return Number(var_d574ee48_value_str);
    }
    // Use the configured limit for a malformed value.
    return var_d574ee48_fallback_num;
}

// Description: Compare a card with the requested keywords using a percentage threshold.
function fun_d574ee48_matches(var_d574ee48_card_obj, var_d574ee48_terms_arr, var_d574ee48_threshold_num) {
    // Remove any stale score when a document is restored from history.
    var var_d574ee48_score_obj = var_d574ee48_card_obj.querySelector(".match_score");
    if (var_d574ee48_score_obj !== null) { var_d574ee48_score_obj.remove(); }
    // Check for a blank search.
    if (var_d574ee48_terms_arr.length === 0) {
        // An empty query imposes no word filter.
        return true;
    }
    // Read the actual title.
    var var_d574ee48_text_str = var_d574ee48_card_obj.querySelector('.item_entry_name').textContent;
    // Locate the optional summary.
    var var_d574ee48_overview_obj = var_d574ee48_card_obj.querySelector('.item_entry_overview');
    // Test whether the summary exists.
    if (var_d574ee48_overview_obj !== null) {
        // Include the optional description.
        var_d574ee48_text_str += ' ' + var_d574ee48_overview_obj.textContent;
    }
    // Tokenize the complete searchable text.
    var var_d574ee48_available_arr = fun_d574ee48_words(var_d574ee48_text_str);
    // Start the match count at zero.
    var var_d574ee48_hits_num = 0;
    // Visit each search term.
    for (var var_d574ee48_term_str of var_d574ee48_terms_arr) {
        // Require a complete word match.
        if (var_d574ee48_available_arr.indexOf(var_d574ee48_term_str) !== -1) {
            // Count matching query terms.
            var_d574ee48_hits_num++;
        }
    }
    // Apply the chosen threshold before rounding the displayed percentage.
    var var_d574ee48_percent_num = 100 * var_d574ee48_hits_num / var_d574ee48_terms_arr.length;
    if (var_d574ee48_percent_num < var_d574ee48_threshold_num) { return false; }
    // Show the same score used for filtering. The percentage remains readable without colour.
    var_d574ee48_score_obj = document.createElement("span");
    var_d574ee48_score_obj.className = "match_score";
    var_d574ee48_score_obj.dataset.level = "low";
    if (var_d574ee48_percent_num >= 80) {
        var_d574ee48_score_obj.dataset.level = "high";
    } else if (var_d574ee48_percent_num >= 50) {
        var_d574ee48_score_obj.dataset.level = "medium";
    }
    var_d574ee48_score_obj.textContent = "Match: " + Number(var_d574ee48_percent_num.toFixed(2)) + "%";
    var_d574ee48_score_obj.title = var_d574ee48_hits_num + " of " + var_d574ee48_terms_arr.length + " keywords";
    var_d574ee48_card_obj.querySelector(".item_entry_name").after(var_d574ee48_score_obj);
    return true;
}

// Description: Encode a page boundary while retaining all current filter settings.
function fun_d574ee48_address(var_d574ee48_params_obj, var_d574ee48_start_num, var_d574ee48_previous_num) {
    // Keep changes local to this link.
    var var_d574ee48_copy_obj = new URLSearchParams(var_d574ee48_params_obj);
    // Use one-based positions in the full ordered catalogue.
    var_d574ee48_copy_obj.set('sb_current_entry', String(var_d574ee48_start_num));
    // Preserve the preceding starting entry for shared links.
    var_d574ee48_copy_obj.set('sb_pce', String(var_d574ee48_previous_num));
    // Encode spaces, ampersands and non-ASCII text safely.
    return '?' + var_d574ee48_copy_obj.toString();
}

// Description: Join checked controls in the compact format used by v4 links.
function fun_d574ee48_checked(var_d574ee48_name_str) {
    // Start with no selections.
    var var_d574ee48_values_arr = [];
    // Inspect this group of controls.
    for (var var_d574ee48_input_obj of document.getElementsByName(var_d574ee48_name_str)) {
        // Check whether the user selected this option.
        if (var_d574ee48_input_obj.checked === true) {
            // Include each selected value exactly once.
            var_d574ee48_values_arr.push(var_d574ee48_input_obj.value);
        }
    }
    // Serialize the selected codes.
    return var_d574ee48_values_arr.join(',');
}

// Description: Restore the form on initial load and browser history traversal.
function fun_d574ee48_restore() {
    // Read the catalogue configuration.
    var var_d574ee48_catalog_obj = document.querySelector('.catalog_holder');
    // The URL is the sole source of display state.
    var var_d574ee48_params_obj = new URLSearchParams(window.location.search);
    // Look for an explicit URL mode.
    var var_d574ee48_mode_str = var_d574ee48_params_obj.get('sb_mode');
    // Check the supported modes.
    if (['search', 'browse', 'dev'].indexOf(var_d574ee48_mode_str) === -1) {
        // Use the page's default mode for a bare address.
        var_d574ee48_mode_str = var_d574ee48_catalog_obj.dataset.mode;
    }
    // Include all categories in a new search.
    var var_d574ee48_types_str = 'su,page,post,upload,link,or';
    // Set the v4 search threshold.
    var var_d574ee48_threshold_num = 70;
    // Detect a browsing request.
    if (var_d574ee48_mode_str === 'browse') {
        // Default to the status feed.
        var_d574ee48_types_str = 'su';
        // Allow any word hit when browsing.
        var_d574ee48_threshold_num = 0;
    }
    // Read the number of visible results.
    var var_d574ee48_quantity_num = fun_d574ee48_positive(var_d574ee48_params_obj.get('sb_quantity'), Number(var_d574ee48_catalog_obj.dataset.limit));
    // Read the one-based catalogue cursor.
    var var_d574ee48_start_num = fun_d574ee48_positive(var_d574ee48_params_obj.get('sb_current_entry'), 1);
    // Default to newest first.
    var var_d574ee48_order_str = 'rc';
    // Test for an explicit ascending order.
    if (var_d574ee48_params_obj.get('sb_order') === 'chronological') {
        // Select oldest first.
        var_d574ee48_order_str = 'chronological';
    }
    // Distinguish no selection from an omitted filter.
    if (var_d574ee48_params_obj.has('sb_types') === true) {
        // Support combined and repeated values.
        var_d574ee48_types_str = var_d574ee48_params_obj.getAll('sb_types').join(',');
    }
    // Include both availability states by default.
    var var_d574ee48_statuses_str = 'exists,removed';
    // Check for an explicit status selection.
    if (var_d574ee48_params_obj.has('sb_statuses') === true) {
        // Combine repeated status parameters.
        var_d574ee48_statuses_str = var_d574ee48_params_obj.getAll('sb_statuses').join(',');
    }
    // Preserve the exact text for redisplay.
    var var_d574ee48_keywords_str = String(var_d574ee48_params_obj.get('sb_keywords') ?? '');
    // Read the requested match percentage.
    var var_d574ee48_raw_str = var_d574ee48_params_obj.get('sb_kmt');
    // Require a number between zero and one hundred.
    if (/^\d+(?:\.\d+)?$/.test(var_d574ee48_raw_str) === true && Number(var_d574ee48_raw_str) <= 100) {
        // Ignore invalid thresholds.
        var_d574ee48_threshold_num = Number(var_d574ee48_raw_str);
    }
    // Retain the effective mode.
    var_d574ee48_params_obj.set('sb_mode', var_d574ee48_mode_str);
    // Store the validated limit.
    var_d574ee48_params_obj.set('sb_quantity', String(var_d574ee48_quantity_num));
    // Preserve the type filter.
    var_d574ee48_params_obj.set('sb_types', var_d574ee48_types_str);
    // Preserve the availability filter.
    var_d574ee48_params_obj.set('sb_statuses', var_d574ee48_statuses_str);
    // Record the effective date order.
    var_d574ee48_params_obj.set('sb_order', var_d574ee48_order_str);
    // Preserve the unmodified search text.
    var_d574ee48_params_obj.set('sb_keywords', var_d574ee48_keywords_str);
    // Make every generated link independent of browser state.
    var_d574ee48_params_obj.set('sb_kmt', String(var_d574ee48_threshold_num));
    // Show quick links outside search mode.
    document.getElementById('browse_controls_holder').hidden = var_d574ee48_mode_str === 'search';
    // Show the form outside browse mode.
    document.getElementById('search_controls_holder').hidden = var_d574ee48_mode_str === 'browse';
    // Reset every form field from the parsed address.
    for (var var_d574ee48_field_obj of document.querySelectorAll('#search_controls_holder input')) {
        // Resolve the field by its parameter name.
        var var_d574ee48_value_str = var_d574ee48_params_obj.get(var_d574ee48_field_obj.name);
        // Separate choices from text and numeric fields.
        if (var_d574ee48_field_obj.type === 'checkbox' || var_d574ee48_field_obj.type === 'radio') {
            // Reset both selected and unselected options.
            var_d574ee48_field_obj.checked = var_d574ee48_value_str.split(',').indexOf(var_d574ee48_field_obj.value) !== -1;
        } else {
            // Replace restored form values instead of appending to them.
            var_d574ee48_field_obj.value = var_d574ee48_value_str;
        }
    }
    // Prepare each browse shortcut.
    for (var var_d574ee48_link_obj of document.querySelectorAll('.browse_control_button_link')) {
        // Copy the effective filters for this shortcut.
        var var_d574ee48_browse_obj = new URLSearchParams(var_d574ee48_params_obj);
        // Change the active category.
        var_d574ee48_browse_obj.set('sb_types', var_d574ee48_link_obj.dataset.type);
        // Navigate to the first matching page.
        var_d574ee48_link_obj.href = fun_d574ee48_address(var_d574ee48_browse_obj, 1, 0);
        // Highlight the sole selected type.
        var_d574ee48_link_obj.classList.toggle('browse_control_button_link_current', var_d574ee48_types_str === var_d574ee48_link_obj.dataset.type);
    }
    // Locate the shared card container.
    var var_d574ee48_holder_obj = document.getElementById('sb_entries_holder');
    // Work with the existing HTML elements.
    var var_d574ee48_cards_arr = Array.prototype.slice.call(var_d574ee48_holder_obj.children);
    // Check the existing document order.
    if ((var_d574ee48_holder_obj.dataset.order ?? 'rc') !== var_d574ee48_order_str) {
        // Reverse only when the ordering actually changes.
        var_d574ee48_cards_arr.reverse();
        // Visit the reversed collection.
        for (var var_d574ee48_node_obj of var_d574ee48_cards_arr) {
            // Move the original card without rebuilding its contents.
            var_d574ee48_holder_obj.appendChild(var_d574ee48_node_obj);
        }
        // Remember the applied order for history restoration.
        var_d574ee48_holder_obj.dataset.order = var_d574ee48_order_str;
    }
    // Normalize search terms once per request.
    var var_d574ee48_terms_arr = [...new Set(fun_d574ee48_words(var_d574ee48_keywords_str))];
    // Split the allowed entry codes.
    var var_d574ee48_types_arr = var_d574ee48_types_str.split(',');
    // Split the allowed status codes.
    var var_d574ee48_statuses_arr = var_d574ee48_statuses_str.split(',');
    // Save full catalogue coordinates, not filtered offsets.
    var var_d574ee48_positions_arr = [];
    // Count matching entries before the requested start.
    var var_d574ee48_before_num = 0;
    // Visit every embedded entry once.
    for (var var_d574ee48_i_num = 0; var_d574ee48_i_num < var_d574ee48_cards_arr.length; var_d574ee48_i_num++) {
        // Read the current HTML card.
        var var_d574ee48_card_obj = var_d574ee48_cards_arr[var_d574ee48_i_num];
        // Clear stale visibility restored by browser history.
        var_d574ee48_card_obj.hidden = true;
        // Test type and status before processing keywords.
        if (var_d574ee48_types_arr.indexOf(var_d574ee48_card_obj.dataset.type) === -1 || var_d574ee48_statuses_arr.indexOf(var_d574ee48_card_obj.dataset.status) === -1 || fun_d574ee48_matches(var_d574ee48_card_obj, var_d574ee48_terms_arr, var_d574ee48_threshold_num) === false) {
            // Skip all entries outside the selected filters.
            continue;
        }
        // Retain the one-based position of a match.
        var_d574ee48_positions_arr.push(var_d574ee48_i_num + 1);
        // Compare its position to the requested start.
        if (var_d574ee48_i_num + 1 < var_d574ee48_start_num) {
            // Count matches preceding the requested entry.
            var_d574ee48_before_num++;
        }
    }
    // Count matches across all pages.
    var var_d574ee48_total_num = var_d574ee48_positions_arr.length;
    // Check whether a shared cursor is past the final match.
    if (var_d574ee48_before_num === var_d574ee48_total_num && var_d574ee48_total_num > 0) {
        // Clamp outdated bookmarks to the final page.
        var_d574ee48_before_num = Math.floor((var_d574ee48_total_num - 1) / var_d574ee48_quantity_num) * var_d574ee48_quantity_num;
        // Restore the first position on that last page.
        var_d574ee48_start_num = var_d574ee48_positions_arr[var_d574ee48_before_num];
    }
    // Cap the final slice at the number of matches.
    var var_d574ee48_end_num = Math.min(var_d574ee48_total_num, var_d574ee48_before_num + var_d574ee48_quantity_num);
    // Walk the selected slice.
    for (var var_d574ee48_j_num = var_d574ee48_before_num; var_d574ee48_j_num < var_d574ee48_end_num; var_d574ee48_j_num++) {
        // Reveal only the requested page.
        var_d574ee48_cards_arr[var_d574ee48_positions_arr[var_d574ee48_j_num] - 1].hidden = false;
    }
    // Locate the live result count.
    var var_d574ee48_summary_obj = document.getElementById('summary');
    // Provide an explicit empty state.
    var_d574ee48_summary_obj.textContent = 'No matching entries.';
    // Check for a nonempty result set.
    if (var_d574ee48_total_num > 0) {
        // Report the visible range and total.
        var_d574ee48_summary_obj.textContent = (var_d574ee48_before_num + 1) + '–' + var_d574ee48_end_num + ' of ' + var_d574ee48_total_num;
    }
    // Locate the forward link.
    var var_d574ee48_next_obj = document.getElementById('prev_next_control_button_link_next');
    // Locate the backward link.
    var var_d574ee48_prev_obj = document.getElementById('prev_next_control_button_link_previous');
    // Hide Next at the end of the list.
    var_d574ee48_next_obj.hidden = var_d574ee48_end_num >= var_d574ee48_total_num;
    // Hide Previous on the first page.
    var_d574ee48_prev_obj.hidden = var_d574ee48_before_num === 0;
    // Check for another result after this slice.
    if (var_d574ee48_next_obj.hidden === false) {
        // Skip intervening non-matching cards.
        var_d574ee48_next_obj.href = fun_d574ee48_address(var_d574ee48_params_obj, var_d574ee48_positions_arr[var_d574ee48_end_num], var_d574ee48_start_num);
    }
    // Check for earlier matches.
    if (var_d574ee48_prev_obj.hidden === false) {
        // Start with the first catalogue position.
        var var_d574ee48_prev_num = 1;
        // Zero means there is no earlier page.
        var var_d574ee48_earlier_num = 0;
        // Check whether the previous page follows page one.
        if (var_d574ee48_before_num > var_d574ee48_quantity_num) {
            // Reconstruct a previous page even without history.
            var_d574ee48_prev_num = var_d574ee48_positions_arr[var_d574ee48_before_num - var_d574ee48_quantity_num];
            // Set the preceding page to the first entry.
            var_d574ee48_earlier_num = 1;
        }
        // Look back two whole result pages.
        if (var_d574ee48_before_num > 2 * var_d574ee48_quantity_num) {
            // Resolve that earlier catalogue position.
            var_d574ee48_earlier_num = var_d574ee48_positions_arr[var_d574ee48_before_num - 2 * var_d574ee48_quantity_num];
        }
        // Read the previous cursor from the URL.
        var var_d574ee48_hint_num = fun_d574ee48_positive(var_d574ee48_params_obj.get('sb_pce'), 0);
        // Validate the supplied cursor against the matching positions.
        if (var_d574ee48_hint_num > 0 && var_d574ee48_before_num >= var_d574ee48_quantity_num && var_d574ee48_hint_num <= var_d574ee48_positions_arr[var_d574ee48_before_num - var_d574ee48_quantity_num] && (var_d574ee48_before_num === var_d574ee48_quantity_num || var_d574ee48_hint_num > var_d574ee48_positions_arr[var_d574ee48_before_num - var_d574ee48_quantity_num - 1])) {
            // Accept a legacy cursor only when it reaches the same page.
            var_d574ee48_prev_num = var_d574ee48_hint_num;
        }
        // Set a usable link even when opened in a new tab.
        var_d574ee48_prev_obj.href = fun_d574ee48_address(var_d574ee48_params_obj, var_d574ee48_prev_num, var_d574ee48_earlier_num);
    }
}

// Description: Submit filters as a real navigation so the result can be bookmarked.
// Wait until the controls and entries exist.
document.addEventListener('DOMContentLoaded', function () {
    // Restore the initial page before accepting changes.
    fun_d574ee48_restore();
    // Handle both Enter and Apply.
    document.getElementById('search_controls_holder').addEventListener('submit', function (var_d574ee48_event_obj) {
        // Combine the checkbox values into comma-separated parameters.
        var_d574ee48_event_obj.preventDefault();
        // Start a new filter query.
        var var_d574ee48_query_obj = new URLSearchParams();
        // Keep the search form visible after submission.
        var_d574ee48_query_obj.set('sb_mode', 'search');
        // Collect order and checkbox selections.
        for (var var_d574ee48_group_str of ['sb_order', 'sb_types', 'sb_statuses']) {
            // Preserve even an explicitly empty selection.
            var_d574ee48_query_obj.set(var_d574ee48_group_str, fun_d574ee48_checked(var_d574ee48_group_str));
        }
        // Collect the three value inputs.
        for (var var_d574ee48_key_str of ['keywords', 'kmt', 'quantity']) {
            // Pass the raw input to the URL encoder.
            var_d574ee48_query_obj.set('sb_' + var_d574ee48_key_str, document.getElementById(var_d574ee48_key_str + '_input').value);
        }
        // Reset pagination and create a shareable history entry.
        window.location.assign(fun_d574ee48_address(var_d574ee48_query_obj, 1, 0));
    });
});
// Handle browser page restoration.
window.addEventListener('pageshow', function (var_d574ee48_event_obj) {
    // Check for a cached document.
    if (var_d574ee48_event_obj.persisted === true) {
        // Discard unsaved edits when returning via the browser cache.
        fun_d574ee48_restore();
    }
});
