"use strict";
const form = document.getElementById("form");
const warning = document.getElementById("warning");
const content = document.getElementById("content");
form. addEventListener ("submit", (event) => {
    if (isEmptyString(content.value) === true) {
        warning.innerText ="空白文字のみの投稿は禁止されています";
        event.preventDefault();
    } else if (isTooLong(content.value) === true) {
        warning.innerText = "140字を超えた投稿は禁止されています";
        event.preventDefault();
    } else {
        warning. innerText = "";
    }
});
function isEmptyString(content) {
    const pattern = /^\s*$/;
    return pattern. test (content);
}
function isTooLong (content) {
    const pattern = /^.{141,}$/;//マジックナンバーの除去は省略
    return pattern. test(content);
}