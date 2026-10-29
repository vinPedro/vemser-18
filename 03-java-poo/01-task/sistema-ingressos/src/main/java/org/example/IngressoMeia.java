package org.example;

import java.util.Locale;

public class IngressoMeia extends Ingresso{

    private String documentoComprobatorio;
    private double percentualDesconto;

    public IngressoMeia(String nomeEvento, double precoBase, String documentoComprobatorio, double percentualDesconto) {
        super(nomeEvento, precoBase);
        this.documentoComprobatorio = documentoComprobatorio;
        this.percentualDesconto = percentualDesconto;
    }

    @Override
    public double calcularPrecoFinal(){
        double valorDesconto = this.getDocumentoComprobatorio().isEmpty() ? 0 : this.getPercentualDesconto();
        return super.calcularPrecoFinal() - (this.getPrecoBase() * valorDesconto) ;
    }

    @Override
    public String toString() {
        return super.toString() + " | Percentual do desconto: R$ " +  String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getPercentualDesconto()) +
                " | Obteve desconto: " + !this.getDocumentoComprobatorio().isEmpty() +
                " | Preço Final do Ingresso: R$ " +  String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularPrecoFinal());
    }

    public String getDocumentoComprobatorio() {
        return documentoComprobatorio;
    }

    public void setDocumentoComprobatorio(String documentoComprobatorio) {
        this.documentoComprobatorio = documentoComprobatorio;
    }

    public double getPercentualDesconto() {
        return percentualDesconto;
    }

    public void setPercentualDesconto(double percentualDesconto) {
        this.percentualDesconto = percentualDesconto;
    }
}
