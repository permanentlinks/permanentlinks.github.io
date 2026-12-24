// Description: Handle optional local browser information, delayed resource links and copy controls.
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    // Only resource pages contain the countdown. Keep ordinary links usable without scripting.
    var var_7ab2ac24_panel_obj = document.querySelector(".redirect");
    if (var_7ab2ac24_panel_obj !== null) {
        var var_7ab2ac24_end_num = Date.now() + 8000;
        var var_7ab2ac24_seconds_obj = document.getElementById("seconds");
        var_7ab2ac24_panel_obj.hidden = false;
        // Compute elapsed time so a throttled background tab does not accumulate drift.
        var var_7ab2ac24_timer_num = window.setInterval(function () {
            var var_7ab2ac24_remaining_num = Math.ceil((var_7ab2ac24_end_num - Date.now()) / 1000);
            if (var_7ab2ac24_remaining_num <= 0) {
                window.clearInterval(var_7ab2ac24_timer_num);
                window.location.replace(document.querySelector(".link_content").href);
                return;
            }
            var_7ab2ac24_seconds_obj.textContent = String(var_7ab2ac24_remaining_num);
        }, 100);
        // Cancelling keeps the original destination available for manual navigation.
        document.getElementById("cancel_redirect").addEventListener("click", function () {
            window.clearInterval(var_7ab2ac24_timer_num);
            var_7ab2ac24_panel_obj.textContent = "Redirect cancelled.";
        });
    }
    // Copy only the value next to the chosen button.
    document.querySelectorAll("[data-copy]").forEach(function (var_7ab2ac24_button_obj) {
        // Reveal the optional tutorial control only when copying is available.
        var_7ab2ac24_button_obj.hidden = false;
        var_7ab2ac24_button_obj.addEventListener("click", async function () {
            var var_7ab2ac24_code_obj = var_7ab2ac24_button_obj.parentElement.querySelector("code");
            try {
                await navigator.clipboard.writeText(var_7ab2ac24_code_obj.textContent);
                var_7ab2ac24_button_obj.textContent = "Copied";
            } catch (var_7ab2ac24_error_obj) {
                // Select the entire digest if the clipboard API is unavailable or denied.
                var var_7ab2ac24_range_obj = document.createRange();
                var_7ab2ac24_range_obj.selectNodeContents(var_7ab2ac24_code_obj);
                window.getSelection().removeAllRanges();
                window.getSelection().addRange(var_7ab2ac24_range_obj);
                var_7ab2ac24_button_obj.textContent = "Selected";
                if (typeof document.execCommand === "function" && document.execCommand("copy") === true) { var_7ab2ac24_button_obj.textContent = "Copied"; }
            }
            window.setTimeout(function () { var_7ab2ac24_button_obj.textContent = "Copy"; }, 1800);
        });
    });
});
