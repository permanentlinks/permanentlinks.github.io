// Description: Interpret a GitHub-style Markdown subset. Never treat the source as HTML.
(function () {
    "use strict";
    // Encode both text and attribute values before assembling the inert fragment.
    function fun_ac5d91c2_escape_text(var_ac5d91c2_text_str) {
        return var_ac5d91c2_text_str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
    }
    // Parse code before emphasis and links. Only recurse into bounded label or emphasis text.
    function fun_ac5d91c2_inline(var_ac5d91c2_text_str, var_ac5d91c2_depth_num) {
        if (var_ac5d91c2_depth_num > 12) { return fun_ac5d91c2_escape_text(var_ac5d91c2_text_str); }
        var var_ac5d91c2_token_obj = /\\([\\`*_~[\]!|])|(`+)([^\n]*?)\2|(!?)\[([^\]\n]*)\]\(\s*(<[^>\n]+>|(?:[^\s()<>]|\([^()\n]*\))+)(?:\s+"[^"\n]*")?\s*\)|<((?:https?:\/\/|mailto:)[^<>\s]+)>|\b((?:https?:\/\/|www\.)[^\s<>"]+)|(\b[\w.+-]{1,64}@[\w.-]+\.\w+)|(\*\*\*|___|\*\*|__|~~|\*|_)(?=\S)(.+?)\10/gi;
        var var_ac5d91c2_out_str = "", var_ac5d91c2_last_num = 0, var_ac5d91c2_match_arr, var_ac5d91c2_url_str, var_ac5d91c2_label_str, var_ac5d91c2_tag_str, var_ac5d91c2_suffix_str;
        // Consume one non-overlapping match at a time.
        while ((var_ac5d91c2_match_arr = var_ac5d91c2_token_obj.exec(var_ac5d91c2_text_str)) !== null) {
            var_ac5d91c2_out_str += fun_ac5d91c2_escape_text(var_ac5d91c2_text_str.slice(var_ac5d91c2_last_num,var_ac5d91c2_match_arr.index));
            var_ac5d91c2_last_num = var_ac5d91c2_token_obj.lastIndex;
            if (var_ac5d91c2_match_arr[1] !== undefined) {
                var_ac5d91c2_out_str += fun_ac5d91c2_escape_text(var_ac5d91c2_match_arr[1]);
            } else if (var_ac5d91c2_match_arr[2] !== undefined) {
                var_ac5d91c2_out_str += "<code>" + fun_ac5d91c2_escape_text(var_ac5d91c2_match_arr[3]) + "</code>";
            } else if (var_ac5d91c2_match_arr[10] !== undefined) {
                // Preserve underscores inside identifiers.
                if (var_ac5d91c2_match_arr[10][0] === "_" && /\w/.test(var_ac5d91c2_text_str.charAt(var_ac5d91c2_match_arr.index-1)) === true) {
                    var_ac5d91c2_out_str += fun_ac5d91c2_escape_text(var_ac5d91c2_match_arr[0]);
                    continue;
                }
                var_ac5d91c2_tag_str = {"***":"strong","___":"strong","**":"strong","__":"strong","~~":"del","*":"em","_":"em"}[var_ac5d91c2_match_arr[10]];
                var_ac5d91c2_label_str = fun_ac5d91c2_inline(var_ac5d91c2_match_arr[11],var_ac5d91c2_depth_num+1);
                if (var_ac5d91c2_match_arr[10].length === 3) { var_ac5d91c2_label_str = "<em>"+var_ac5d91c2_label_str+"</em>"; }
                var_ac5d91c2_out_str += "<"+var_ac5d91c2_tag_str+">"+var_ac5d91c2_label_str+"</"+var_ac5d91c2_tag_str+">";
            } else {
                // Explicit links, inline images, email and bare web addresses.
                var_ac5d91c2_suffix_str = "";
                if (var_ac5d91c2_match_arr[6] !== undefined) {
                    var_ac5d91c2_url_str = var_ac5d91c2_match_arr[6].replace(/^<|>$/g,"");
                    var_ac5d91c2_label_str = var_ac5d91c2_match_arr[5];
                } else if (var_ac5d91c2_match_arr[9] !== undefined) {
                    var_ac5d91c2_label_str = var_ac5d91c2_match_arr[9];
                    var_ac5d91c2_url_str = "mailto:"+var_ac5d91c2_label_str;
                } else {
                    var_ac5d91c2_url_str = var_ac5d91c2_match_arr[7] || var_ac5d91c2_match_arr[8];
                    if (var_ac5d91c2_match_arr[8] !== undefined) {
                        var_ac5d91c2_suffix_str = var_ac5d91c2_url_str.match(/[.,;:!?\])]*$/)[0];
                        var_ac5d91c2_url_str = var_ac5d91c2_url_str.slice(0,var_ac5d91c2_url_str.length-var_ac5d91c2_suffix_str.length);
                    }
                    var_ac5d91c2_label_str = var_ac5d91c2_url_str;
                    if (/^www\./i.test(var_ac5d91c2_url_str) === true) { var_ac5d91c2_url_str = "https://"+var_ac5d91c2_url_str; }
                }
                if (var_ac5d91c2_match_arr[4] === "!") {
                    var_ac5d91c2_out_str += '<img alt="'+fun_ac5d91c2_escape_text(var_ac5d91c2_label_str)+'" src="'+fun_ac5d91c2_escape_text(var_ac5d91c2_url_str)+'">';
                } else {
                    var_ac5d91c2_out_str += '<a href="'+fun_ac5d91c2_escape_text(var_ac5d91c2_url_str)+'">'+fun_ac5d91c2_escape_text(var_ac5d91c2_label_str)+'</a>'+fun_ac5d91c2_escape_text(var_ac5d91c2_suffix_str);
                }
            }
        }
        return var_ac5d91c2_out_str+fun_ac5d91c2_escape_text(var_ac5d91c2_text_str.slice(var_ac5d91c2_last_num));
    }
    // Split a table row without splitting escaped pipes.
    function fun_ac5d91c2_cells(var_ac5d91c2_line_str) {
        return var_ac5d91c2_line_str.trim().replace(/^\||\|$/g,"").replace(/\\\|/g,"\x00").split("|");
    }
    // Render a heading row followed by as many body rows as the author supplies.
    function fun_ac5d91c2_row(var_ac5d91c2_line_str,var_ac5d91c2_tag_str,var_ac5d91c2_align_arr) {
        var var_ac5d91c2_values_arr = fun_ac5d91c2_cells(var_ac5d91c2_line_str), var_ac5d91c2_html_str = "<tr>", var_ac5d91c2_index_num, var_ac5d91c2_align_str;
        for (var_ac5d91c2_index_num=0; var_ac5d91c2_index_num<var_ac5d91c2_align_arr.length; var_ac5d91c2_index_num++) {
            var_ac5d91c2_align_str = "left";
            if (/:$/.test(var_ac5d91c2_align_arr[var_ac5d91c2_index_num].trim()) === true) {
                var_ac5d91c2_align_str = "right";
                if (var_ac5d91c2_align_arr[var_ac5d91c2_index_num].trim()[0] === ":") { var_ac5d91c2_align_str = "center"; }
            }
            var_ac5d91c2_html_str += '<'+var_ac5d91c2_tag_str+' class="align_'+var_ac5d91c2_align_str+'">'+fun_ac5d91c2_inline((var_ac5d91c2_values_arr[var_ac5d91c2_index_num] || "").trim().replace(/\x00/g,"|"),0)+'</'+var_ac5d91c2_tag_str+'>';
        }
        return var_ac5d91c2_html_str+"</tr>";
    }
    // Parse consecutive lines into blocks, retaining indentation for nested lists.
    function fun_ac5d91c2_blocks(var_ac5d91c2_lines_arr,var_ac5d91c2_depth_num) {
        if (var_ac5d91c2_depth_num > 24) { return "<pre>"+fun_ac5d91c2_escape_text(var_ac5d91c2_lines_arr.join("\n"))+"</pre>"; }
        var var_ac5d91c2_i_num=0, var_ac5d91c2_out_str="", var_ac5d91c2_paragraph_arr=[], var_ac5d91c2_line_str, var_ac5d91c2_next_str, var_ac5d91c2_match_arr, var_ac5d91c2_end_obj, var_ac5d91c2_tag_str, var_ac5d91c2_part_arr, var_ac5d91c2_align_arr, var_ac5d91c2_indent_num, var_ac5d91c2_task_arr, var_ac5d91c2_ordered_boo;
        var var_ac5d91c2_list_obj = /^( *)([-*+]|\d+[.)])\s+(.*)$/;
        // Flush soft line breaks and preserve explicit hard breaks.
        function fun_ac5d91c2_flush() {
            if (var_ac5d91c2_paragraph_arr.length > 0) {
                var_ac5d91c2_out_str += "<p>"+fun_ac5d91c2_inline(var_ac5d91c2_paragraph_arr.join("\n"),0).replace(/ {2,}\n/g,"<br>")+"</p>";
                var_ac5d91c2_paragraph_arr = [];
            }
        }
        while (var_ac5d91c2_i_num < var_ac5d91c2_lines_arr.length) {
            var_ac5d91c2_line_str = var_ac5d91c2_lines_arr[var_ac5d91c2_i_num++];
            var_ac5d91c2_next_str = var_ac5d91c2_lines_arr[var_ac5d91c2_i_num] || "";
            if (var_ac5d91c2_line_str.trim() === "") {
                fun_ac5d91c2_flush();
            } else if ((var_ac5d91c2_match_arr = /^ {0,3}(`{3,}|~{3,})/.exec(var_ac5d91c2_line_str)) !== null) {
                // A matching fence must be at least as long as its opener.
                fun_ac5d91c2_flush();
                var_ac5d91c2_end_obj = new RegExp("^ {0,3}"+var_ac5d91c2_match_arr[1][0]+"{"+var_ac5d91c2_match_arr[1].length+",}\\s*$");
                var_ac5d91c2_part_arr=[];
                while (var_ac5d91c2_i_num<var_ac5d91c2_lines_arr.length && var_ac5d91c2_end_obj.test(var_ac5d91c2_lines_arr[var_ac5d91c2_i_num]) === false) { var_ac5d91c2_part_arr.push(var_ac5d91c2_lines_arr[var_ac5d91c2_i_num++]); }
                var_ac5d91c2_i_num++;
                var_ac5d91c2_out_str += "<pre><code>"+fun_ac5d91c2_escape_text(var_ac5d91c2_part_arr.join("\n"))+"</code></pre>";
            } else if ((var_ac5d91c2_match_arr = /^ {0,3}(#{1,6})(?:\s+|$)(.*)/.exec(var_ac5d91c2_line_str)) !== null) {
                fun_ac5d91c2_flush();
                var_ac5d91c2_tag_str="h"+var_ac5d91c2_match_arr[1].length;
                var_ac5d91c2_out_str+="<"+var_ac5d91c2_tag_str+">"+fun_ac5d91c2_inline(var_ac5d91c2_match_arr[2].replace(/\s+#+\s*$/,""),0)+"</"+var_ac5d91c2_tag_str+">";
            } else if (/^ {0,3}(=+|-+)\s*$/.test(var_ac5d91c2_next_str) === true && /^\s*[-*+>]/.test(var_ac5d91c2_line_str) === false) {
                fun_ac5d91c2_flush();
                var_ac5d91c2_tag_str="h2";
                if (var_ac5d91c2_next_str.trim()[0] === "=") { var_ac5d91c2_tag_str="h1"; }
                var_ac5d91c2_out_str+="<"+var_ac5d91c2_tag_str+">"+fun_ac5d91c2_inline(var_ac5d91c2_line_str,0)+"</"+var_ac5d91c2_tag_str+">";
                var_ac5d91c2_i_num++;
            } else if (/^ {0,3}((\*\s*){3,}|(-\s*){3,}|(_\s*){3,})$/.test(var_ac5d91c2_line_str) === true) {
                fun_ac5d91c2_flush();
                var_ac5d91c2_out_str+="<hr>";
            } else if (/^ {0,3}>/.test(var_ac5d91c2_line_str) === true) {
                fun_ac5d91c2_flush();
                var_ac5d91c2_part_arr=[var_ac5d91c2_line_str.replace(/^ {0,3}> ?/,"")];
                while (var_ac5d91c2_i_num<var_ac5d91c2_lines_arr.length && /^ {0,3}>/.test(var_ac5d91c2_lines_arr[var_ac5d91c2_i_num]) === true) { var_ac5d91c2_part_arr.push(var_ac5d91c2_lines_arr[var_ac5d91c2_i_num++].replace(/^ {0,3}> ?/,"")); }
                var_ac5d91c2_out_str+="<blockquote>"+fun_ac5d91c2_blocks(var_ac5d91c2_part_arr,var_ac5d91c2_depth_num+1)+"</blockquote>";
            } else if (var_ac5d91c2_line_str.indexOf("|")!==-1 && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(var_ac5d91c2_next_str) === true && fun_ac5d91c2_cells(var_ac5d91c2_line_str).length===fun_ac5d91c2_cells(var_ac5d91c2_next_str).length) {
                fun_ac5d91c2_flush();
                var_ac5d91c2_align_arr=fun_ac5d91c2_cells(var_ac5d91c2_next_str);
                var_ac5d91c2_i_num++;
                var_ac5d91c2_out_str+="<table><thead>"+fun_ac5d91c2_row(var_ac5d91c2_line_str,"th",var_ac5d91c2_align_arr)+"</thead><tbody>";
                while (var_ac5d91c2_i_num<var_ac5d91c2_lines_arr.length && var_ac5d91c2_lines_arr[var_ac5d91c2_i_num].indexOf("|")!==-1) { var_ac5d91c2_out_str+=fun_ac5d91c2_row(var_ac5d91c2_lines_arr[var_ac5d91c2_i_num++],"td",var_ac5d91c2_align_arr); }
                var_ac5d91c2_out_str+="</tbody></table>";
            } else if ((var_ac5d91c2_match_arr=var_ac5d91c2_list_obj.exec(var_ac5d91c2_line_str)) !== null) {
                fun_ac5d91c2_flush();
                var_ac5d91c2_indent_num=var_ac5d91c2_match_arr[1].length;
                var_ac5d91c2_ordered_boo=/^\d/.test(var_ac5d91c2_match_arr[2]);
                var_ac5d91c2_tag_str="ul";
                if (var_ac5d91c2_ordered_boo === true) {
                    var_ac5d91c2_tag_str="ol";
                    var_ac5d91c2_out_str+='<ol start="'+parseInt(var_ac5d91c2_match_arr[2],10)+'">';
                } else { var_ac5d91c2_out_str+="<ul>"; }
                var_ac5d91c2_i_num--;
                // Consume sibling items, then recursively interpret indented children.
                while (var_ac5d91c2_i_num<var_ac5d91c2_lines_arr.length && (var_ac5d91c2_match_arr=var_ac5d91c2_list_obj.exec(var_ac5d91c2_lines_arr[var_ac5d91c2_i_num])) !== null && var_ac5d91c2_match_arr[1].length===var_ac5d91c2_indent_num && /^\d/.test(var_ac5d91c2_match_arr[2])===var_ac5d91c2_ordered_boo) {
                    var_ac5d91c2_i_num++;
                    var_ac5d91c2_line_str=var_ac5d91c2_match_arr[3];
                    var_ac5d91c2_out_str+="<li>";
                    var_ac5d91c2_task_arr=/^\[([ xX])\]\s+/.exec(var_ac5d91c2_line_str);
                    if (var_ac5d91c2_task_arr !== null) {
                        var_ac5d91c2_out_str+='<input type="checkbox" disabled';
                        if (var_ac5d91c2_task_arr[1]!==" ") { var_ac5d91c2_out_str+=" checked"; }
                        var_ac5d91c2_out_str+="> ";
                        var_ac5d91c2_line_str=var_ac5d91c2_line_str.slice(var_ac5d91c2_task_arr[0].length);
                    }
                    var_ac5d91c2_out_str+=fun_ac5d91c2_inline(var_ac5d91c2_line_str,0);
                    var_ac5d91c2_part_arr=[];
                    while (var_ac5d91c2_i_num<var_ac5d91c2_lines_arr.length && var_ac5d91c2_lines_arr[var_ac5d91c2_i_num].search(/\S/)>var_ac5d91c2_indent_num) { var_ac5d91c2_part_arr.push(var_ac5d91c2_lines_arr[var_ac5d91c2_i_num++].slice(var_ac5d91c2_indent_num+1)); }
                    if (var_ac5d91c2_part_arr.length>0) { var_ac5d91c2_out_str+=fun_ac5d91c2_blocks(var_ac5d91c2_part_arr,var_ac5d91c2_depth_num+1); }
                    var_ac5d91c2_out_str+="</li>";
                }
                var_ac5d91c2_out_str+="</"+var_ac5d91c2_tag_str+">";
            } else {
                var_ac5d91c2_paragraph_arr.push(var_ac5d91c2_line_str);
            }
        }
        fun_ac5d91c2_flush();
        return var_ac5d91c2_out_str;
    }
    // Expose only the document converter.
    window.RitcheyMarkdown = function (var_ac5d91c2_source_str) {
        return fun_ac5d91c2_blocks(var_ac5d91c2_source_str.replace(/\r\n?/g,"\n").split("\n"),0);
    };
}());
