// Description: Compare a user-selected file with its expected digest in the browser.
// Wait for the verification form.
document.addEventListener('DOMContentLoaded', function () {
    // Discard results when the selection or comparison changes.
    document.getElementById('verify').addEventListener('input', function () {
        document.getElementById('actual').parentElement.hidden = true;
        document.getElementById('verification').textContent = '';
    });
    // Handle the verification request.
    document.getElementById('verify').addEventListener('submit', async function (var_84abc2a3_event_obj) {
        // Keep file bytes on this device.
        var_84abc2a3_event_obj.preventDefault();
        // Locate the feedback area.
        var var_84abc2a3_result_obj = document.getElementById('verification');
        // Normalize hexadecimal case.
        var var_84abc2a3_expected_str = document.getElementById('checksum').value.trim().toLowerCase();
        document.getElementById('actual').parentElement.hidden = true;
        // Handle browser read or verification errors.
        try {
            // Prevent the user from switching inputs during an asynchronous read.
            document.querySelectorAll('#verify input,#verify select,#verify button').forEach(function (var_84abc2a3_control_obj) {
                var_84abc2a3_control_obj.disabled = true;
            });
            // Show progress while reading the file.
            var_84abc2a3_result_obj.textContent = 'Checking…';
            // Read only the selected file.
            var var_84abc2a3_bytes_obj = await document.getElementById('file').files[0].arrayBuffer();
            // Use the selected algorithm on the unmodified file bytes.
            var var_84abc2a3_hex_str = await window.fun_7bd550b7_checksum(document.getElementById('algorithm').value, new Uint8Array(var_84abc2a3_bytes_obj));
            // Show the computed digest whether or not a comparison was requested.
            document.getElementById('actual').textContent = var_84abc2a3_hex_str;
            document.getElementById('actual').parentElement.hidden = false;
            if (var_84abc2a3_expected_str === '') {
                var_84abc2a3_result_obj.textContent = 'Checksum calculated.';
                return;
            }
            // Compare the full digest with the supplied value.
            if (var_84abc2a3_hex_str === var_84abc2a3_expected_str) {
                // Report a successful match.
                var_84abc2a3_result_obj.textContent = 'Checksum matches.';
            } else {
                // Report a mismatch.
                var_84abc2a3_result_obj.textContent = 'Checksum does not match.';
            }
        } catch (var_84abc2a3_error_obj) {
            // Explain unavailable browser support.
            var_84abc2a3_result_obj.textContent = 'Could not verify this file. Use HTTPS or localhost and check file access.';
        } finally {
            // Release controls on both success and failure.
            document.querySelectorAll('#verify input,#verify select,#verify button').forEach(function (var_84abc2a3_control_obj) {
                var_84abc2a3_control_obj.disabled = false;
            });
        }
    });
});

// Read the algorithm and checksum independently from the query string.
document.addEventListener("DOMContentLoaded", function () {
    var var_84abc2a3_params_obj = new URLSearchParams(window.location.search);
    var var_84abc2a3_algorithm_str = (var_84abc2a3_params_obj.get("algorithm") || "SHA-256").toUpperCase();
    var var_84abc2a3_checksum_str = var_84abc2a3_params_obj.get("checksum") || "";
    // Restrict prefilled values to supported algorithms and full hexadecimal digests.
    var var_84abc2a3_lengths_obj = {"SHA3-256":64, "SHA3-512":128, "SHA-256":64, "SHA-512":128, "SHA-1":40, "MD5":32, "CRC32":8};
    if (Object.prototype.hasOwnProperty.call(var_84abc2a3_lengths_obj, var_84abc2a3_algorithm_str) === false) {
        document.getElementById("verification").textContent = "Unsupported algorithm.";
        return;
    }
    document.getElementById("algorithm").value = var_84abc2a3_algorithm_str;
    if (var_84abc2a3_checksum_str === "") { return; }
    if (var_84abc2a3_checksum_str.length === var_84abc2a3_lengths_obj[var_84abc2a3_algorithm_str] && /^[a-f0-9]+$/i.test(var_84abc2a3_checksum_str)) {
        document.getElementById("checksum").value = var_84abc2a3_checksum_str;
    } else {
        document.getElementById("verification").textContent = "The supplied checksum is invalid for this algorithm.";
    }
});
