package org.example.model;

import java.util.Locale;

public class ProdutoDigital extends Produto {

    private float tamanhoArquivoMB;

    public ProdutoDigital(String nome, double precoBase, float tamanhoArquivoMB) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() + calcularCustoDownload();
    }

    @Override
    public String detalhesProduto(){
        return super.detalhesProduto() + "Tipo do Produto: Produto Digital | " + " Tamanho do Arquivo: " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getTamanhoArquivoMB())  + "mb | Preço final do Produto: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularPrecoFinal()) ;
    }

    public double calcularCustoDownload(){
        return this.getTamanhoArquivoMB() * 0.02d;
    }

    public float getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public void setTamanhoArquivoMB(float tamanhoArquivoMB) {
        this.tamanhoArquivoMB = tamanhoArquivoMB;
    }

}
