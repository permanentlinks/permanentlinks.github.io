// Description: Compare the reported browser major version with the January 2026 releases.
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    var var_7ab2ac24_agent_str = navigator.userAgent;
    var var_7ab2ac24_browser_str = "Unknown";
    var var_7ab2ac24_version_str = "Unknown";
    var var_7ab2ac24_os_str = "Unknown";
    var var_7ab2ac24_minimum_obj = { Firefox: 147, Chrome: 144, Chromium: 144, Edge: 144 };
    // Match the most specific identifier first. Several browsers also report Chrome.
    var var_7ab2ac24_patterns_obj = {
        Edge: /(?:Edg|Edge|EdgiOS|EdgA)\/([\d.]+)/,
        Opera: /(?:OPR|OPiOS)\/([\d.]+)/,
        "Samsung Internet": /SamsungBrowser\/([\d.]+)/,
        Vivaldi: /Vivaldi\/([\d.]+)/,
        Firefox: /(?:Firefox|FxiOS)\/([\d.]+)/,
        Chromium: /Chromium\/([\d.]+)/,
        Chrome: /(?:Chrome|CriOS)\/([\d.]+)/,
        Safari: /Version\/([\d.]+).*Safari/
    };
    for (var var_7ab2ac24_name_str of Object.keys(var_7ab2ac24_patterns_obj)) {
        var var_7ab2ac24_match_arr = var_7ab2ac24_patterns_obj[var_7ab2ac24_name_str].exec(var_7ab2ac24_agent_str);
        if (var_7ab2ac24_match_arr !== null) {
            var_7ab2ac24_browser_str = var_7ab2ac24_name_str;
            var_7ab2ac24_version_str = var_7ab2ac24_match_arr[1];
            break;
        }
    }
    // Chromium can send a Chrome token. Consult local brand information when available.
    if (var_7ab2ac24_browser_str === "Chrome" && navigator.userAgentData !== undefined) {
        var var_7ab2ac24_brands_arr = navigator.userAgentData.brands.map(function (var_7ab2ac24_item_obj) {
            return var_7ab2ac24_item_obj.brand;
        });
        if (var_7ab2ac24_brands_arr.includes("Chromium") && !var_7ab2ac24_brands_arr.includes("Google Chrome")) {
            var_7ab2ac24_browser_str = "Chromium";
        }
    }
    // Mobile systems may also report Linux or macOS.
    if (/Android/.test(var_7ab2ac24_agent_str)) { var_7ab2ac24_os_str = "Android"; }
    else if (/iPhone|iPad|iPod/.test(var_7ab2ac24_agent_str) || (/Macintosh/.test(var_7ab2ac24_agent_str) && navigator.maxTouchPoints > 1)) { var_7ab2ac24_os_str = "iOS / iPadOS"; }
    else if (/Windows/.test(var_7ab2ac24_agent_str)) { var_7ab2ac24_os_str = "Windows"; }
    else if (/CrOS/.test(var_7ab2ac24_agent_str)) { var_7ab2ac24_os_str = "Chrome OS"; }
    else if (/Macintosh/.test(var_7ab2ac24_agent_str)) { var_7ab2ac24_os_str = "macOS"; }
    else if (/Linux/.test(var_7ab2ac24_agent_str)) { var_7ab2ac24_os_str = "Linux"; }
    // Display only the three requested details and the support result.
    var var_7ab2ac24_details_obj = { Browser: var_7ab2ac24_browser_str, "Browser Version": var_7ab2ac24_version_str, OS: var_7ab2ac24_os_str };
    for (var var_7ab2ac24_label_str of Object.keys(var_7ab2ac24_details_obj)) {
        var var_7ab2ac24_term_obj = document.createElement("dt");
        var var_7ab2ac24_value_obj = document.createElement("dd");
        var_7ab2ac24_term_obj.textContent = var_7ab2ac24_label_str;
        var_7ab2ac24_value_obj.textContent = var_7ab2ac24_details_obj[var_7ab2ac24_label_str];
        document.getElementById("visitor").append(var_7ab2ac24_term_obj, var_7ab2ac24_value_obj);
    }
    var var_7ab2ac24_status_obj = document.getElementById("system_status");
    // Emphasize just the verdict and keep the text meaningful without colour.
    var var_7ab2ac24_result_obj = document.createElement("strong");
    var_7ab2ac24_result_obj.textContent = "unsupported";
    if (parseInt(var_7ab2ac24_version_str, 10) >= var_7ab2ac24_minimum_obj[var_7ab2ac24_browser_str]) {
        var_7ab2ac24_result_obj.textContent = "supported";
    }
    var_7ab2ac24_result_obj.className = var_7ab2ac24_result_obj.textContent;
    var_7ab2ac24_status_obj.textContent = "Your system is ";
    var_7ab2ac24_status_obj.append(var_7ab2ac24_result_obj, ".");
});
