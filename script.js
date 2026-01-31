document.addEventListener("DOMContentLoaded", function () {
    const htmlCode = document.getElementById("html-code");
    const cssCode = document.getElementById("css-code");
    const jsCode = document.getElementById("js-code");
    const preview = document.getElementById("preview");

    function updatePreview() {
        const html = htmlCode.value;
        const css = `<style>${cssCode.value}</style>`;
        const js = `<script>${jsCode.value}<\/script>`;
        const content = `${html}${css}${js}`;
        preview.srcdoc = content;
    }

    htmlCode.addEventListener("input", updatePreview);
    cssCode.addEventListener("input", updatePreview);
    jsCode.addEventListener("input", updatePreview);

    // Initial preview update
    updatePreview();
});
