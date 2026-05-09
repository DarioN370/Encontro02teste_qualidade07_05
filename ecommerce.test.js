const calcularDesconto = require('./ecommerce')

describe('Suíte de testes: Cálculo de Descontos no carrinho final', ()=>{
    //VALOR COM DESCONTO DE FRETE GRATIS
    it('Deve retornar FRETE GRATIS (desconto de R$20) para compras maiores ou iguais a 100R$', ()=>{
        expect(calcularDesconto(101)).toBe(valorComDesconto)
    })
     //CARRINHO NORMAL
    it('Deve cobrar o valor inteiro sem frete gratis', ()=>{
        expect(calcularDesconto(99)).toBe("Valor total não alterado")
    })
})
