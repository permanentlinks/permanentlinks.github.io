// Description: Render Markdown examples and switch upload previews while preserving the original text.
document.addEventListener("DOMContentLoaded", function () {
    "use strict";
    // On opted-in posts each tutorial panel or legacy quotation contains one Markdown example.
    if (document.body.dataset.kind === "post") {
        // Take a snapshot before adding any rendered blockquotes.
        for (var var_35cef1ab_quote_obj of document.querySelectorAll(".item_content > blockquote, .item_content > .syntax_example > .syntax_source")) {
            // Parse the literal source in a detached template.
            var var_35cef1ab_example_obj = document.createElement("template");
            // Read only the code inside a tutorial panel, or the entire legacy quotation.
            var var_35cef1ab_literal_obj = var_35cef1ab_quote_obj.querySelector("pre > code") || var_35cef1ab_quote_obj;
            // Preserve hard breaks and list indentation.
            var_35cef1ab_example_obj.innerHTML = window.RitcheyMarkdown(var_35cef1ab_literal_obj.textContent);
            // Give each example its own result area.
            var var_35cef1ab_output_obj = document.createElement("div");
            // Use the preview typography without duplicating IDs.
            var_35cef1ab_output_obj.className = "markdown_result";
            // Label new examples while retaining the original quotation layout.
            if (var_35cef1ab_literal_obj !== var_35cef1ab_quote_obj) {
                var var_35cef1ab_label_obj = document.createElement("strong");
                var_35cef1ab_label_obj.textContent = "Result";
                var_35cef1ab_output_obj.appendChild(var_35cef1ab_label_obj);
            }
            // Copy only allowed elements and attributes.
            fun_35cef1ab_copy_safe(var_35cef1ab_example_obj.content, var_35cef1ab_output_obj);
            // Keep the quoted original available to copy.
            var_35cef1ab_quote_obj.after(var_35cef1ab_output_obj);
        }
        return;
    }
    // Resolve the fixed controls and the two independent display areas.
    var var_35cef1ab_controls_obj = document.getElementById("preview_modes");
    var var_35cef1ab_plain_obj = document.getElementById("preview_plain");
    var var_35cef1ab_result_obj = document.getElementById("preview_rendered");
    if (var_35cef1ab_controls_obj === null || var_35cef1ab_plain_obj === null || var_35cef1ab_result_obj === null) { return; }
    // Read the text once. Browsers omit BR elements from textContent.
    var var_35cef1ab_source_str = "";
    var_35cef1ab_plain_obj.childNodes.forEach(function (var_35cef1ab_child_obj) {
        if (var_35cef1ab_child_obj.nodeName === "BR") {
            var_35cef1ab_source_str += "\n";
        } else {
            var_35cef1ab_source_str += var_35cef1ab_child_obj.textContent;
        }
    });
    var var_35cef1ab_buttons_arr = var_35cef1ab_controls_obj.querySelectorAll("button[data-mode]");
    // Copy only recognized document elements into a fresh fragment. Never import source nodes.
    function fun_35cef1ab_copy_safe(var_35cef1ab_from_obj,var_35cef1ab_into_obj) {
        var var_35cef1ab_node_obj, var_35cef1ab_tag_str, var_35cef1ab_clean_obj, var_35cef1ab_url_str, var_35cef1ab_class_str;
        for (var_35cef1ab_node_obj=var_35cef1ab_from_obj.firstChild; var_35cef1ab_node_obj!==null; var_35cef1ab_node_obj=var_35cef1ab_node_obj.nextSibling) {
            if (var_35cef1ab_node_obj.nodeType === 3) {
                var_35cef1ab_into_obj.appendChild(document.createTextNode(var_35cef1ab_node_obj.data));
                continue;
            }
            if (var_35cef1ab_node_obj.nodeType !== 1 || var_35cef1ab_node_obj.namespaceURI !== "http://www.w3.org/1999/xhtml") { continue; }
            var_35cef1ab_tag_str = var_35cef1ab_node_obj.localName;
            if (/^(a|img|div|p|span|h[1-6]|s|strong|em|del|hr|br|ul|ol|li|blockquote|pre|code|table|thead|tbody|tr|td|th|input)$/.test(var_35cef1ab_tag_str) === false) { continue; }
            var_35cef1ab_clean_obj=document.createElement(var_35cef1ab_tag_str);
            // Restrict styling to the two converters' own classes.
            var_35cef1ab_class_str=var_35cef1ab_node_obj.className;
            if (/^(?:(?:rml_[a-z_]+|align_(?:left|right|center)) *)+$/.test(var_35cef1ab_class_str) === true) { var_35cef1ab_clean_obj.className=var_35cef1ab_class_str; }
            if (var_35cef1ab_tag_str === "input") {
                var_35cef1ab_clean_obj.type="checkbox";
                var_35cef1ab_clean_obj.disabled=true;
                var_35cef1ab_clean_obj.checked=var_35cef1ab_node_obj.hasAttribute("checked");
            } else if (var_35cef1ab_tag_str === "ol") {
                var_35cef1ab_clean_obj.start=var_35cef1ab_node_obj.start;
            } else if (var_35cef1ab_tag_str === "a" || var_35cef1ab_tag_str === "img") {
                // Read the decoded attribute, reject control characters and allow only web or local paths.
                var_35cef1ab_url_str=(var_35cef1ab_node_obj.getAttribute("src") || var_35cef1ab_node_obj.getAttribute("href") || "").trim();
                if (var_35cef1ab_tag_str === "img") { var_35cef1ab_clean_obj.alt=var_35cef1ab_node_obj.alt; }
                if (var_35cef1ab_url_str !== "" && /[\x00-\x1f\x7f\\]/.test(var_35cef1ab_url_str) === false &&
                    (/^[^/?#]*:/.test(var_35cef1ab_url_str) === false || /^https?:\/\//i.test(var_35cef1ab_url_str) === true || (var_35cef1ab_tag_str === "a" && /^mailto:/i.test(var_35cef1ab_url_str) === true))) {
                    var_35cef1ab_clean_obj.referrerPolicy="no-referrer";
                    if (var_35cef1ab_tag_str === "a") {
                        var_35cef1ab_clean_obj.href=var_35cef1ab_url_str;
                        var_35cef1ab_clean_obj.rel="noopener noreferrer";
                    } else {
                        var_35cef1ab_clean_obj.src=var_35cef1ab_url_str;
                    }
                }
            }
            // Drop comments, event attributes, styles, IDs and all other untrusted properties.
            fun_35cef1ab_copy_safe(var_35cef1ab_node_obj,var_35cef1ab_clean_obj);
            var_35cef1ab_into_obj.appendChild(var_35cef1ab_clean_obj);
        }
    }
    // Parse into an inert template, then display a sanitized copy.
    function fun_35cef1ab_select_mode(var_35cef1ab_mode_str) {
        var var_35cef1ab_template_obj, var_35cef1ab_fragment_obj, var_35cef1ab_i_num;
        if (var_35cef1ab_mode_str !== "plain") {
            var_35cef1ab_template_obj=document.createElement("template");
            var_35cef1ab_fragment_obj=document.createDocumentFragment();
            try {
                if (var_35cef1ab_mode_str === "rml") {
                    var_35cef1ab_template_obj.innerHTML=window.RitcheyRmlParser.parse(var_35cef1ab_source_str);
                } else {
                    var_35cef1ab_template_obj.innerHTML=window.RitcheyMarkdown(var_35cef1ab_source_str);
                }
                fun_35cef1ab_copy_safe(var_35cef1ab_template_obj.content,var_35cef1ab_fragment_obj);
            } catch (var_35cef1ab_error_obj) {
                // Keep plain text accessible if a malformed document exceeds browser limits.
                var_35cef1ab_fragment_obj=document.createTextNode("Preview unavailable. Select Plain-Text to read the original.");
            }
            var_35cef1ab_result_obj.textContent="";
            var_35cef1ab_result_obj.appendChild(var_35cef1ab_fragment_obj);
        }
        var_35cef1ab_result_obj.hidden=var_35cef1ab_mode_str==="plain";
        var_35cef1ab_plain_obj.hidden=var_35cef1ab_mode_str!=="plain";
        for (var_35cef1ab_i_num=0; var_35cef1ab_i_num<var_35cef1ab_buttons_arr.length; var_35cef1ab_i_num++) {
            var_35cef1ab_buttons_arr[var_35cef1ab_i_num].setAttribute("aria-pressed",String(var_35cef1ab_buttons_arr[var_35cef1ab_i_num].dataset.mode===var_35cef1ab_mode_str));
        }
    }
    // Listen only to the actual controls, never a button within the preview.
    var_35cef1ab_controls_obj.addEventListener("click",function (var_35cef1ab_event_obj) {
        if (var_35cef1ab_event_obj.target.tagName==="BUTTON") { fun_35cef1ab_select_mode(var_35cef1ab_event_obj.target.dataset.mode); }
    });
    var_35cef1ab_controls_obj.hidden=false;
});
