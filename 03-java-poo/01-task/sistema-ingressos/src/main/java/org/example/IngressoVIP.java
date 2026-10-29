package org.example;

import java.util.Locale;

public class IngressoVIP extends Ingresso{

    private double valorCamarote;
    private boolean temOpenBar;

    public IngressoVIP(String nomeEvento, double precoBase, boolean temOpenBar, double valorCamarote) {
        super(nomeEvento, precoBase);
        this.temOpenBar = temOpenBar;
        this.valorCamarote = valorCamarote;
    }

    @Override
    public double calcularPrecoFinal(){
        double valorOpenBar = this.isTemOpenBar()? 50 : 0;
        return super.calcularPrecoFinal() + this.getValorCamarote() + valorOpenBar;
    }

    @Override
    public String toString() {
        return super.toString() + " | Preço do Camarote do evento: R$ " +  String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getValorCamarote()) +
                " | OpenBar: " + this.isTemOpenBar() +
                " | Preço Final do Ingresso: R$ " +  String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularPrecoFinal());
    }

    public boolean isTemOpenBar() {
        return temOpenBar;
    }

    public void setTemOpenBar(boolean temOpenBar) {
        this.temOpenBar = temOpenBar;
    }

    public double getValorCamarote() {
        return valorCamarote;
    }

    public void setValorCamarote(double valorCamarote) {
        this.valorCamarote = valorCamarote;
    }
}
