function runCode() {
    // 1. Get the code from the textarea
    var code = document.getElementById("codeEditor").value;

    // 2. Get the iframe element where we show the result
    var iframe = document.getElementById("previewFrame");

    // 3. Write the code into the iframe (this is like loading a new webpage)
    iframe.srcdoc = code;
}

// 4. Run the default code automatically when page loads
window.onload = function() {
    runCode();
};