package org.example;

import java.util.Locale;

public class Ingresso {

    private String nomeEvento;
    private double precoBase;

    public Ingresso(String nomeEvento, double precoBase) {
        this.nomeEvento = nomeEvento;
        this.precoBase = precoBase;
    }

    public double calcularPrecoFinal(){
        return this.getPrecoBase();
    }

    @Override
    public String toString() {
        return "Nome do evento: " + this.getNomeEvento() + " | Preço Base do evento: R$ " +  String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getPrecoBase());
    }

    public String getNomeEvento() {
        return nomeEvento;
    }

    public void setNomeEvento(String nomeEvento) {
        this.nomeEvento = nomeEvento;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public void setPrecoBase(double precoBase) {
        this.precoBase = precoBase;
    }
}
