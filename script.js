function formatYears(years) {
    if (years.length === 0) return ''
    if (years.length === 1) return String(years[0])
        const last = years[years.length - 1]
    return `${years.slice(0, -1).join(', ')} e ${last}`
}

function messiStatus(winYears) {
    const totalWins = winYears.length
    const yearsText = formatYears(winYears)
    return `Messi venceu ${totalWins} ${totalWins === 1 ? 'vez' : 'vezes'} a Bola de Ouro. Mentira? Olha os anos aí: ${yearsText}.`
}

const wins = [2009, 2010, 2011, 2012, 2015, 2019, 2021, 2023]
console.log(messiStatus(wins))

// Eu pratiquei o array e length com uma conversa que tive que com um colega que disse que o Messi era ruim
// join + regex pra trocar o ultima virgula por um "e"
// funções: return e console.log
// estou melhor cada dia que mecho com strings or numbers, sim.
