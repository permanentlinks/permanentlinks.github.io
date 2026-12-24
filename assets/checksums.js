/* Description: Binary file checksums adapted from the supplied Ritchey RML To HTML v1 Hash Strings widget. */
(function () {
    "use strict";

    var var_7bd550b7_mask64_bigint = (1n << 64n) - 1n;
    var var_7bd550b7_keccak_rotation_arr = [
        0, 1, 62, 28, 27,
        36, 44, 6, 55, 20,
        3, 10, 43, 25, 39,
        41, 45, 15, 21, 8,
        18, 2, 61, 56, 14
    ];
    var var_7bd550b7_keccak_round_arr = [
        0x0000000000000001n, 0x0000000000008082n, 0x800000000000808an, 0x8000000080008000n,
        0x000000000000808bn, 0x0000000080000001n, 0x8000000080008081n, 0x8000000000008009n,
        0x000000000000008an, 0x0000000000000088n, 0x0000000080008009n, 0x000000008000000an,
        0x000000008000808bn, 0x800000000000008bn, 0x8000000000008089n, 0x8000000000008003n,
        0x8000000000008002n, 0x8000000000000080n, 0x000000000000800an, 0x800000008000000an,
        0x8000000080008081n, 0x8000000000008080n, 0x0000000080000001n, 0x8000000080008008n
    ];

    function fun_7bd550b7_rotate_left_64_i1790129990_v1(var_7bd550b7_value_bigint, var_7bd550b7_shift_int) {
        if (var_7bd550b7_shift_int === 0) { return var_7bd550b7_value_bigint & var_7bd550b7_mask64_bigint; }
        return ((var_7bd550b7_value_bigint << BigInt(var_7bd550b7_shift_int)) |
            (var_7bd550b7_value_bigint >> BigInt(64 - var_7bd550b7_shift_int))) & var_7bd550b7_mask64_bigint;
    }

    function fun_7bd550b7_keccak_f_i1790129991_v1(var_7bd550b7_state_arr) {
        var var_7bd550b7_round_int = 0;
        var var_7bd550b7_x_int = 0;
        var var_7bd550b7_y_int = 0;
        var var_7bd550b7_c_arr = new Array(5);
        var var_7bd550b7_d_arr = new Array(5);
        var var_7bd550b7_b_arr = new Array(25);
        for (var_7bd550b7_round_int = 0; var_7bd550b7_round_int < 24; var_7bd550b7_round_int += 1) {
            for (var_7bd550b7_x_int = 0; var_7bd550b7_x_int < 5; var_7bd550b7_x_int += 1) {
                var_7bd550b7_c_arr[var_7bd550b7_x_int] = var_7bd550b7_state_arr[var_7bd550b7_x_int] ^
                    var_7bd550b7_state_arr[var_7bd550b7_x_int + 5] ^ var_7bd550b7_state_arr[var_7bd550b7_x_int + 10] ^
                    var_7bd550b7_state_arr[var_7bd550b7_x_int + 15] ^ var_7bd550b7_state_arr[var_7bd550b7_x_int + 20];
            }
            for (var_7bd550b7_x_int = 0; var_7bd550b7_x_int < 5; var_7bd550b7_x_int += 1) {
                var_7bd550b7_d_arr[var_7bd550b7_x_int] = var_7bd550b7_c_arr[(var_7bd550b7_x_int + 4) % 5] ^
                    fun_7bd550b7_rotate_left_64_i1790129990_v1(var_7bd550b7_c_arr[(var_7bd550b7_x_int + 1) % 5], 1);
            }
            for (var_7bd550b7_y_int = 0; var_7bd550b7_y_int < 5; var_7bd550b7_y_int += 1) {
                for (var_7bd550b7_x_int = 0; var_7bd550b7_x_int < 5; var_7bd550b7_x_int += 1) {
                    var_7bd550b7_state_arr[var_7bd550b7_x_int + (5 * var_7bd550b7_y_int)] =
                        (var_7bd550b7_state_arr[var_7bd550b7_x_int + (5 * var_7bd550b7_y_int)] ^ var_7bd550b7_d_arr[var_7bd550b7_x_int]) & var_7bd550b7_mask64_bigint;
                }
            }
            for (var_7bd550b7_y_int = 0; var_7bd550b7_y_int < 5; var_7bd550b7_y_int += 1) {
                for (var_7bd550b7_x_int = 0; var_7bd550b7_x_int < 5; var_7bd550b7_x_int += 1) {
                    var var_7bd550b7_source_int = var_7bd550b7_x_int + (5 * var_7bd550b7_y_int);
                    var var_7bd550b7_target_x_int = var_7bd550b7_y_int;
                    var var_7bd550b7_target_y_int = ((2 * var_7bd550b7_x_int) + (3 * var_7bd550b7_y_int)) % 5;
                    var_7bd550b7_b_arr[var_7bd550b7_target_x_int + (5 * var_7bd550b7_target_y_int)] =
                        fun_7bd550b7_rotate_left_64_i1790129990_v1(var_7bd550b7_state_arr[var_7bd550b7_source_int], var_7bd550b7_keccak_rotation_arr[var_7bd550b7_source_int]);
                }
            }
            for (var_7bd550b7_y_int = 0; var_7bd550b7_y_int < 5; var_7bd550b7_y_int += 1) {
                for (var_7bd550b7_x_int = 0; var_7bd550b7_x_int < 5; var_7bd550b7_x_int += 1) {
                    var var_7bd550b7_current_bigint = var_7bd550b7_b_arr[var_7bd550b7_x_int + (5 * var_7bd550b7_y_int)];
                    var var_7bd550b7_next_bigint = var_7bd550b7_b_arr[((var_7bd550b7_x_int + 1) % 5) + (5 * var_7bd550b7_y_int)];
                    var var_7bd550b7_next2_bigint = var_7bd550b7_b_arr[((var_7bd550b7_x_int + 2) % 5) + (5 * var_7bd550b7_y_int)];
                    var_7bd550b7_state_arr[var_7bd550b7_x_int + (5 * var_7bd550b7_y_int)] =
                        (var_7bd550b7_current_bigint ^ ((~var_7bd550b7_next_bigint) & var_7bd550b7_next2_bigint)) & var_7bd550b7_mask64_bigint;
                }
            }
            var_7bd550b7_state_arr[0] = (var_7bd550b7_state_arr[0] ^ var_7bd550b7_keccak_round_arr[var_7bd550b7_round_int]) & var_7bd550b7_mask64_bigint;
        }
    }

    function fun_7bd550b7_sha3_i1790129992_v1(var_7bd550b7_bytes_obj, var_7bd550b7_bits_int) {
        var var_7bd550b7_rate_int = var_7bd550b7_bits_int === 256 ? 136 : 72;
        var var_7bd550b7_output_int = var_7bd550b7_bits_int / 8;
        var var_7bd550b7_state_arr = new Array(25).fill(0n);
        var var_7bd550b7_padded_arr = new Uint8Array(var_7bd550b7_bytes_obj.length + var_7bd550b7_rate_int - (var_7bd550b7_bytes_obj.length % var_7bd550b7_rate_int));
        var var_7bd550b7_offset_int = 0;
        var var_7bd550b7_lane_int = 0;
        var var_7bd550b7_byte_int = 0;
        var var_7bd550b7_value_bigint = 0n;
        var var_7bd550b7_result_arr = [];
        // The last byte can hold both SHA3 padding markers.
        var_7bd550b7_padded_arr.set(var_7bd550b7_bytes_obj);
        var_7bd550b7_padded_arr[var_7bd550b7_bytes_obj.length] = 0x06;
        var_7bd550b7_padded_arr[var_7bd550b7_padded_arr.length - 1] |= 0x80;
        for (var_7bd550b7_offset_int = 0; var_7bd550b7_offset_int < var_7bd550b7_padded_arr.length; var_7bd550b7_offset_int += var_7bd550b7_rate_int) {
            for (var_7bd550b7_lane_int = 0; var_7bd550b7_lane_int < (var_7bd550b7_rate_int / 8); var_7bd550b7_lane_int += 1) {
                var_7bd550b7_value_bigint = 0n;
                for (var_7bd550b7_byte_int = 0; var_7bd550b7_byte_int < 8; var_7bd550b7_byte_int += 1) {
                    var_7bd550b7_value_bigint |= BigInt(var_7bd550b7_padded_arr[var_7bd550b7_offset_int + (var_7bd550b7_lane_int * 8) + var_7bd550b7_byte_int]) << BigInt(var_7bd550b7_byte_int * 8);
                }
                var_7bd550b7_state_arr[var_7bd550b7_lane_int] = (var_7bd550b7_state_arr[var_7bd550b7_lane_int] ^ var_7bd550b7_value_bigint) & var_7bd550b7_mask64_bigint;
            }
            fun_7bd550b7_keccak_f_i1790129991_v1(var_7bd550b7_state_arr);
        }
        while (var_7bd550b7_result_arr.length < var_7bd550b7_output_int) {
            for (var_7bd550b7_lane_int = 0; var_7bd550b7_lane_int < (var_7bd550b7_rate_int / 8) && var_7bd550b7_result_arr.length < var_7bd550b7_output_int; var_7bd550b7_lane_int += 1) {
                var_7bd550b7_value_bigint = var_7bd550b7_state_arr[var_7bd550b7_lane_int];
                for (var_7bd550b7_byte_int = 0; var_7bd550b7_byte_int < 8 && var_7bd550b7_result_arr.length < var_7bd550b7_output_int; var_7bd550b7_byte_int += 1) {
                    var_7bd550b7_result_arr.push(Number((var_7bd550b7_value_bigint >> BigInt(var_7bd550b7_byte_int * 8)) & 0xffn));
                }
            }
            if (var_7bd550b7_result_arr.length < var_7bd550b7_output_int) {
                fun_7bd550b7_keccak_f_i1790129991_v1(var_7bd550b7_state_arr);
            }
        }
        return new Uint8Array(var_7bd550b7_result_arr);
    }

    function fun_7bd550b7_rotate_left_32_i1790129993_v1(var_7bd550b7_value_int, var_7bd550b7_shift_int) {
        return ((var_7bd550b7_value_int << var_7bd550b7_shift_int) | (var_7bd550b7_value_int >>> (32 - var_7bd550b7_shift_int))) >>> 0;
    }

    function fun_7bd550b7_md5_i1790129994_v1(var_7bd550b7_bytes_obj) {
        var var_7bd550b7_s_arr = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
        var var_7bd550b7_k_arr = [];
        var var_7bd550b7_data_arr = new Uint8Array(Math.ceil((var_7bd550b7_bytes_obj.length + 9) / 64) * 64);
        var var_7bd550b7_bit_length_bigint = BigInt(var_7bd550b7_bytes_obj.length) * 8n;
        var var_7bd550b7_i_int = 0;
        var var_7bd550b7_offset_int = 0;
        var var_7bd550b7_m_arr = new Array(16);
        var var_7bd550b7_a0_int = 0x67452301;
        var var_7bd550b7_b0_int = 0xefcdab89;
        var var_7bd550b7_c0_int = 0x98badcfe;
        var var_7bd550b7_d0_int = 0x10325476;
        var var_7bd550b7_a_int = 0;
        var var_7bd550b7_b_int = 0;
        var var_7bd550b7_c_int = 0;
        var var_7bd550b7_d_int = 0;
        var var_7bd550b7_f_int = 0;
        var var_7bd550b7_g_int = 0;
        var var_7bd550b7_temp_int = 0;
        var var_7bd550b7_sum_int = 0;
        var var_7bd550b7_result_arr = [];
        for (var_7bd550b7_i_int = 0; var_7bd550b7_i_int < 64; var_7bd550b7_i_int += 1) {
            var_7bd550b7_k_arr.push(Math.floor(Math.abs(Math.sin(var_7bd550b7_i_int + 1)) * 4294967296) >>> 0);
        }
        var_7bd550b7_data_arr.set(var_7bd550b7_bytes_obj);
        var_7bd550b7_data_arr[var_7bd550b7_bytes_obj.length] = 0x80;
        for (var_7bd550b7_i_int = 0; var_7bd550b7_i_int < 8; var_7bd550b7_i_int += 1) {
            var_7bd550b7_data_arr[var_7bd550b7_data_arr.length - 8 + var_7bd550b7_i_int] = Number((var_7bd550b7_bit_length_bigint >> BigInt(var_7bd550b7_i_int * 8)) & 0xffn);
        }
        for (var_7bd550b7_offset_int = 0; var_7bd550b7_offset_int < var_7bd550b7_data_arr.length; var_7bd550b7_offset_int += 64) {
            for (var_7bd550b7_i_int = 0; var_7bd550b7_i_int < 16; var_7bd550b7_i_int += 1) {
                var var_7bd550b7_base_int = var_7bd550b7_offset_int + (var_7bd550b7_i_int * 4);
                var_7bd550b7_m_arr[var_7bd550b7_i_int] = (var_7bd550b7_data_arr[var_7bd550b7_base_int] |
                    (var_7bd550b7_data_arr[var_7bd550b7_base_int + 1] << 8) |
                    (var_7bd550b7_data_arr[var_7bd550b7_base_int + 2] << 16) |
                    (var_7bd550b7_data_arr[var_7bd550b7_base_int + 3] << 24)) >>> 0;
            }
            var_7bd550b7_a_int = var_7bd550b7_a0_int;
            var_7bd550b7_b_int = var_7bd550b7_b0_int;
            var_7bd550b7_c_int = var_7bd550b7_c0_int;
            var_7bd550b7_d_int = var_7bd550b7_d0_int;
            for (var_7bd550b7_i_int = 0; var_7bd550b7_i_int < 64; var_7bd550b7_i_int += 1) {
                if (var_7bd550b7_i_int < 16) {
                    var_7bd550b7_f_int = (var_7bd550b7_b_int & var_7bd550b7_c_int) | ((~var_7bd550b7_b_int) & var_7bd550b7_d_int);
                    var_7bd550b7_g_int = var_7bd550b7_i_int;
                } else if (var_7bd550b7_i_int < 32) {
                    var_7bd550b7_f_int = (var_7bd550b7_d_int & var_7bd550b7_b_int) | ((~var_7bd550b7_d_int) & var_7bd550b7_c_int);
                    var_7bd550b7_g_int = ((5 * var_7bd550b7_i_int) + 1) % 16;
                } else if (var_7bd550b7_i_int < 48) {
                    var_7bd550b7_f_int = var_7bd550b7_b_int ^ var_7bd550b7_c_int ^ var_7bd550b7_d_int;
                    var_7bd550b7_g_int = ((3 * var_7bd550b7_i_int) + 5) % 16;
                } else {
                    var_7bd550b7_f_int = var_7bd550b7_c_int ^ (var_7bd550b7_b_int | (~var_7bd550b7_d_int));
                    var_7bd550b7_g_int = (7 * var_7bd550b7_i_int) % 16;
                }
                var_7bd550b7_temp_int = var_7bd550b7_d_int;
                var_7bd550b7_d_int = var_7bd550b7_c_int;
                var_7bd550b7_c_int = var_7bd550b7_b_int;
                var_7bd550b7_sum_int = (var_7bd550b7_a_int + var_7bd550b7_f_int + var_7bd550b7_k_arr[var_7bd550b7_i_int] + var_7bd550b7_m_arr[var_7bd550b7_g_int]) >>> 0;
                var_7bd550b7_b_int = (var_7bd550b7_b_int + fun_7bd550b7_rotate_left_32_i1790129993_v1(var_7bd550b7_sum_int, var_7bd550b7_s_arr[var_7bd550b7_i_int])) >>> 0;
                var_7bd550b7_a_int = var_7bd550b7_temp_int;
            }
            var_7bd550b7_a0_int = (var_7bd550b7_a0_int + var_7bd550b7_a_int) >>> 0;
            var_7bd550b7_b0_int = (var_7bd550b7_b0_int + var_7bd550b7_b_int) >>> 0;
            var_7bd550b7_c0_int = (var_7bd550b7_c0_int + var_7bd550b7_c_int) >>> 0;
            var_7bd550b7_d0_int = (var_7bd550b7_d0_int + var_7bd550b7_d_int) >>> 0;
        }
        [var_7bd550b7_a0_int, var_7bd550b7_b0_int, var_7bd550b7_c0_int, var_7bd550b7_d0_int].forEach(function (var_7bd550b7_word_int) {
            var var_7bd550b7_j_int = 0;
            for (var_7bd550b7_j_int = 0; var_7bd550b7_j_int < 4; var_7bd550b7_j_int += 1) {
                var_7bd550b7_result_arr.push((var_7bd550b7_word_int >>> (var_7bd550b7_j_int * 8)) & 0xff);
            }
        });
        return new Uint8Array(var_7bd550b7_result_arr);
    }

    function fun_7bd550b7_crc32_i1790129995_v1(var_7bd550b7_bytes_obj) {
        var var_7bd550b7_crc_int = 0xffffffff;
        var var_7bd550b7_i_int = 0;
        var var_7bd550b7_j_int = 0;
        for (var_7bd550b7_i_int = 0; var_7bd550b7_i_int < var_7bd550b7_bytes_obj.length; var_7bd550b7_i_int += 1) {
            var_7bd550b7_crc_int = (var_7bd550b7_crc_int ^ var_7bd550b7_bytes_obj[var_7bd550b7_i_int]) >>> 0;
            for (var_7bd550b7_j_int = 0; var_7bd550b7_j_int < 8; var_7bd550b7_j_int += 1) {
                if ((var_7bd550b7_crc_int & 1) !== 0) {
                    var_7bd550b7_crc_int = ((var_7bd550b7_crc_int >>> 1) ^ 0xedb88320) >>> 0;
                } else {
                    var_7bd550b7_crc_int = (var_7bd550b7_crc_int >>> 1) >>> 0;
                }
            }
        }
        return (var_7bd550b7_crc_int ^ 0xffffffff) >>> 0;
    }

    function fun_7bd550b7_bytes_to_hex_i1790129996_v1(var_7bd550b7_bytes_obj) {
        var var_7bd550b7_result_str = "";
        var var_7bd550b7_i_int = 0;
        for (var_7bd550b7_i_int = 0; var_7bd550b7_i_int < var_7bd550b7_bytes_obj.length; var_7bd550b7_i_int += 1) {
            var_7bd550b7_result_str += var_7bd550b7_bytes_obj[var_7bd550b7_i_int].toString(16).padStart(2, "0");
        }
        return var_7bd550b7_result_str;
    }


    // Consume raw bytes, including embedded zeroes. Preserve leading zeroes in the result.
    function fun_7bd550b7_local(var_7bd550b7_algorithm_str, var_7bd550b7_bytes_obj) {
        switch (var_7bd550b7_algorithm_str) {
            case "SHA3-256":
                return fun_7bd550b7_bytes_to_hex_i1790129996_v1(fun_7bd550b7_sha3_i1790129992_v1(var_7bd550b7_bytes_obj, 256));
            case "SHA3-512":
                return fun_7bd550b7_bytes_to_hex_i1790129996_v1(fun_7bd550b7_sha3_i1790129992_v1(var_7bd550b7_bytes_obj, 512));
            case "MD5":
                return fun_7bd550b7_bytes_to_hex_i1790129996_v1(fun_7bd550b7_md5_i1790129994_v1(var_7bd550b7_bytes_obj));
            case "CRC32":
                return fun_7bd550b7_crc32_i1790129995_v1(var_7bd550b7_bytes_obj).toString(16).padStart(8, "0");
            default:
                throw new Error("Unsupported algorithm.");
        }
    }

    // The same local script runs as a worker when served over HTTP or HTTPS.
    if (typeof document === "undefined") {
        self.onmessage = function (var_7bd550b7_event_obj) {
            self.postMessage(fun_7bd550b7_local(var_7bd550b7_event_obj.data.algorithm, var_7bd550b7_event_obj.data.bytes));
        };
        return;
    }
    var var_7bd550b7_url_str = document.currentScript.src;
    window.fun_7bd550b7_checksum = async function (var_7bd550b7_algorithm_str, var_7bd550b7_bytes_obj) {
        // Keep the existing browser implementations for the three native algorithms.
        if (["SHA-256", "SHA-512", "SHA-1"].includes(var_7bd550b7_algorithm_str)) {
            var var_7bd550b7_buffer_obj = await crypto.subtle.digest(var_7bd550b7_algorithm_str, var_7bd550b7_bytes_obj);
            return fun_7bd550b7_bytes_to_hex_i1790129996_v1(new Uint8Array(var_7bd550b7_buffer_obj));
        }
        // Local file previews may disallow workers.
        if (location.protocol === "file:" || typeof Worker === "undefined") {
            return fun_7bd550b7_local(var_7bd550b7_algorithm_str, var_7bd550b7_bytes_obj);
        }
        // Transfer ownership of the input to avoid copying it into a second message buffer.
        return new Promise(function (var_7bd550b7_resolve_fun, var_7bd550b7_reject_fun) {
            var var_7bd550b7_worker_obj = new Worker(var_7bd550b7_url_str);
            var_7bd550b7_worker_obj.onmessage = function (var_7bd550b7_event_obj) {
                var_7bd550b7_worker_obj.terminate();
                var_7bd550b7_resolve_fun(var_7bd550b7_event_obj.data);
            };
            var_7bd550b7_worker_obj.onerror = function (var_7bd550b7_error_obj) {
                var_7bd550b7_worker_obj.terminate();
                var_7bd550b7_reject_fun(var_7bd550b7_error_obj);
            };
            var_7bd550b7_worker_obj.postMessage({algorithm: var_7bd550b7_algorithm_str, bytes: var_7bd550b7_bytes_obj}, [var_7bd550b7_bytes_obj.buffer]);
        });
    };
}());
