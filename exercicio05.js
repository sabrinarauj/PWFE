let n = prompt("Digite um valor: ")

if (n < 0) {
    console.log("Valor inválido")
} else {
    for (let i = 1; i <= n; i++) {
        console.log(i)
    }
}

console.log(n)