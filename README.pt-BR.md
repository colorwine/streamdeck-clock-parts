# Relógio em Partes para Stream Deck

Plugin leve para Elgato Stream Deck que exibe partes do relógio em botões separados.

[English](README.md)

## Ações

- **Hora:** hora atual no formato de 24 horas.
- **Minuto:** minuto atual.
- **Segundo:** segundo atual.
- **Data:** dia e mês em linhas separadas.

Hora, minuto e segundo usam Impact a 52 px, centralizado no botão. A hora é branca, o minuto tem opacidade de 75% e o segundo, de 50%. A data usa um estilo compacto com um divisor entre dia e mês. O plugin usa o fuso horário local do sistema e não possui painel de configurações.

## Requisitos

- Node.js 24 ou mais recente para desenvolvimento.
- Stream Deck 7.1 ou mais recente.

## Compilar e testar

```powershell
npm ci
npm test
npm run build
npm run validate
npm run pack
```

O comando `pack` cria um instalador `.streamDeckPlugin` na pasta do projeto. Abra esse arquivo para instalar o plugin.

O plugin usa um único timer para as ações visíveis. Ele atualiza a cada segundo quando há uma ação de segundos visível; caso contrário, atualiza uma vez por minuto. Uma nova imagem SVG só é enviada quando o valor exibido muda.

## Contribuições

Issues e pull requests são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md) para ver o fluxo de desenvolvimento e contribuição.
