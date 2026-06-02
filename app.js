let contaenergiaEletrica
let contaAgua
let contaInternet
let aluguel
let funcionarios
let custoTotal



contaenergiaEletrica = parseInt( prompt ("informe o valor da conta de energia Eletrica") )
contaAgua = parseInt( prompt ("informe o valorda da sua conta de Agua") )
contaInternet = parseInt( prompt ("informe o valor da sua conta de internet") )
aluguel = parseInt( prompt ("informe o valor do aluguel") )
funcionarios = parseInt( prompt ("informe o custo com os funcionarios") )

custoTotal = contaenergiaEletrica + contaAgua + contaInternet + aluguel + funcionarios

alert ("O CUSTO TOTAL É R$" + custoTotal)