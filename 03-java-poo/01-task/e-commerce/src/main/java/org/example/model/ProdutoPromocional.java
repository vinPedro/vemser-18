package org.example.model;

import java.util.Locale;

public class ProdutoPromocional extends Produto{

    private float descontoFixo;

    public ProdutoPromocional(String nome, double precoBase,float descontoFixo) {
        super(nome, precoBase);
        this.descontoFixo = descontoFixo;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() - (getPrecoBase() * (descontoFixo/100));
    }

    @Override
    public String detalhesProduto(){
        return super.detalhesProduto() + "Tipo do Produto: Produto Promocional | " + " Desconto Fixo: " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getDescontoFixo())  + "% | Preço final do Produto: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularPrecoFinal()) ;
    }

    public float getDescontoFixo() {
        return descontoFixo;
    }

    public void setDescontoFixo(float descontoFixo) {
        this.descontoFixo = descontoFixo;
    }
}
