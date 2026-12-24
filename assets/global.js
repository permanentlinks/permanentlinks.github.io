// Description: Activate page navigation after the document has loaded.
// Wait until the layout is parsed.
document.addEventListener('DOMContentLoaded', function () {
    // Find the normal footer action.
    var var_078c81f9_top_obj = document.getElementById('top_button');
    // Check whether the page has a footer.
    if (var_078c81f9_top_obj !== null) {
        // Handle the return button.
        var_078c81f9_top_obj.addEventListener('click', function () {
            // Return to the start of the document.
            window.scrollTo(0, 0);
        });
    }
    // Only Navigation contains a return action.
    var var_078c81f9_menu_obj = document.getElementById('return_menu');
    // Require an HTTP referring page before enabling Return.
    if (var_078c81f9_menu_obj !== null && /^https?:\/\//i.test(document.referrer) === true) {
        // Retain query parameters from the referring page.
        document.getElementById('return_link').href = document.referrer;
        // Reveal the single Navigation header action.
        var_078c81f9_menu_obj.hidden = false;
    }
});
