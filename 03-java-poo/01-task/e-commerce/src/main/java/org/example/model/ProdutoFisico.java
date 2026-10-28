package org.example.model;

import java.util.Locale;

public class ProdutoFisico extends Produto{

    private float peso;
    private double taxaFrete;


    public ProdutoFisico(String nome, double precoBase, float peso) {
        super(nome, precoBase);
        this.peso = peso;
        this.taxaFrete = calcularTaxaFrete();
    }

    @Override
    public double calcularPrecoFinal(){
        return getPrecoBase() + calcularTaxaFrete();
    }

    @Override
    public String detalhesProduto(){
        return super.detalhesProduto() + "Tipo do Produto: Produto Fisico | " + " Peso: " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getPeso())  + " | Taxa de Frete: " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getTaxaFrete())  + " | Preço final do Produto: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularPrecoFinal());
    }

    public double calcularTaxaFrete(){
        return this.peso * 2;
    }

    public float getPeso() {
        return peso;
    }

    public void setPeso(float peso) {
        this.peso = peso;
    }

    public double getTaxaFrete() {
        return taxaFrete;
    }

    public void setTaxaFrete(double taxaFrete) {
        this.taxaFrete = taxaFrete;
    }
}
