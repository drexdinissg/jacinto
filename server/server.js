
const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

const ficheiroJogos = path.join(__dirname, 'jogos.json')

app.get('/api/jogos', (req, res) => {
    try {
        const jogos = JSON.parse(fs.readFileSync(ficheiroJogos, 'utf8'))
        res.json(jogos)
    } catch (erro) {
        res.status(500).json({ erro: 'Erro ao carregar jogos' })
    }
})

app.post('/api/jogos', (req, res) => {
    try {
        const { name, type, preco, avaliacao, url, imagem, banner } = req.body

        if (!name || !type || !url || !imagem || !banner ||
            preco === undefined || avaliacao === undefined) {
            return res.status(400).json({ erro: 'Preenche todos os campos' })
        }

        if (
            typeof name !== 'string' ||
            typeof type !== 'string' ||
            typeof url !== 'string' ||
            typeof imagem !== 'string' ||
            typeof banner !== 'string' ||
            !Number.isFinite(preco) ||
            !Number.isFinite(avaliacao) ||
            preco < 0 ||
            avaliacao < 0 ||
            avaliacao > 100
        ) {
            return res.status(400).json({ erro: 'Dados inválidos' })
        }

        const jogos = JSON.parse(fs.readFileSync(ficheiroJogos, 'utf8'))

        if (jogos.some((jogo) => jogo.url === url.trim())) {
            return res.status(409).json({ erro: 'Este URL já existe' })
        }

        const novoJogo = {
            name: name.trim(),
            type: type.trim(),
            preco,
            avaliacao,
            url: url.trim(),
            imagem: imagem.trim(),
            banner: banner.trim(),
            lixo: './assets/lixo.png'
        }

        jogos.push(novoJogo)

        fs.writeFileSync(
            ficheiroJogos,
            JSON.stringify(jogos, null, 2),
            'utf8'
        )

        res.status(201).json(novoJogo)
    } catch (erro) {
        console.error(erro)
        res.status(500).json({ erro: 'Erro ao criar jogo' })
    }
})

app.delete('/api/jogos/:url', (req, res) => {
    try {
        const jogos = JSON.parse(fs.readFileSync(ficheiroJogos, 'utf8'))
        const indice = jogos.findIndex((jogo) => jogo.url === req.params.url)

        if (indice === -1) {
            return res.status(404).json({ erro: 'Jogo não encontrado' })
        }

        jogos.splice(indice, 1)

        fs.writeFileSync(
            ficheiroJogos,
            JSON.stringify(jogos, null, 2),
            'utf8'
        )

        res.status(204).send()
    } catch (erro) {
        console.error(erro)
        res.status(500).json({ erro: 'Erro ao remover jogo' })
    }
})

app.listen(PORT, () => {
    console.log(`Servidor ativo em http://localhost:${PORT}`)
})
