const els={textInput:document.getElementById('text-input'),charWithSpace:document.getElementById('char-with-space'),charWithoutSpace:document.getElementById('char-without-space'),wordCount:document.getElementById('word-count'),lineCount:document.getElementById('line-count'),clearBtn:document.getElementById('clear-btn')};

function updateMetrics(){const text=els.textInput.value;els.charWithSpace.textContent=text.length;els.charWithoutSpace.textContent=text.replace(/\s/g,'').length;els.wordCount.textContent=text.trim()?text.trim().split(/\s+/).length:0;els.lineCount.textContent=text.length?text.split(/\r\n|\r|\n/).length:0;}

els.textInput.addEventListener('input',updateMetrics);
els.clearBtn.addEventListener('click',()=>{els.textInput.value='';updateMetrics();});
updateMetrics();