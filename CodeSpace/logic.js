let html_textarea = document.getElementById('html')
let css_textarea = document.getElementById('css')
let js_textarea = document.getElementById('js')
let run = document.getElementById('run')
let iframe = document.getElementById('live')

run.addEventListener('click',function(){
    console.log("button was clicked")
    let htmlCode = html_textarea.value
    let cssCode = css_textarea.value
    let jsCode = js_textarea.value

    console.log(htmlCode)
    console.log(cssCode)
    console.log(jsCode)

    let complete_code = `
    <html>
    <head>
    <style> ${cssCode} </style>
    </head>

    <body>
    ${htmlCode}
    
    <script>
    ${jsCode}
    </script>
    </body>
    </html>

    `
    console.log(complete_code)
    iframe.srcdoc = complete_code


})



let clear = document.getElementById('clear');
clear.addEventListener('click',function(){
    console.log("clear button clicked")
    html_textarea.value = ''
    css_textarea.value = ''
    js_textarea.value = ''
    iframe.srcdoc = ''


})

let light = document.getElementById('light');

light.addEventListener('click',function(){
    let body = document.getElementById('body')
    body.classList.add('light')
}
)

let dark = document.getElementById('dark')
dark.addEventListener('click',function(){
    body.classList.remove('light')
})

let download = document.getElementById('download')
download.addEventListener('click',function(){
    
    let htmlCode = html_textarea.value
    let cssCode = css_textarea.value
    let jsCode = js_textarea.value

    console.log(htmlCode)
    console.log(cssCode)
    console.log(jsCode)

    let complete_code = `
    <html>
    <head>
    <style> ${cssCode} </style>
    </head>

    <body>
    ${htmlCode}
    
    <script>
    ${jsCode}
    </script>
    </body>
    </html>

    `
    let blob = new Blob([complete_code], {type:'text/html'})
    console.log(blob)
    let fileURL = URL.createObjectURL(blob)
    console.log(fileURL)
    let link = document.createElement('a');

    link.href = fileURL;
    link.download = 'CodeSpace.html';
    link.click()

setTimeout(() => {
    URL.revokeObjectURL(fileURL);
}, 1000);

})