const{app, BrowserWindow} = require('electron')

function criarJanela(){
    const opcoes = {
        width: 700,
        height: 700
    }

    const janela = new BrowserWindow(opcoes)
    janela.loadFile('index.html')
}
app.whenReady().then(criarJanela)
    