package org.example.model;

import java.util.Locale;

public abstract class Imovel {

    private String endereco;
    private double areaTotal;
    private double valorBaseAluguel;

    public Imovel(double areaTotal, String endereco, double valorBaseAluguel) {
        this.areaTotal = areaTotal;
        this.endereco = endereco;
        this.valorBaseAluguel = valorBaseAluguel;
    }

    public abstract double calcularValorTotalLocacao();

    public double getAreaTotal() {
        return areaTotal;
    }

    @Override
    public String toString() {
        return "Área: " + this.getAreaTotal()  + " | Endereço: " + this.getEndereco() + " | Valor Base dos Alugueis: R$ " +
                String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getValorBaseAluguel());
    }

    public void setAreaTotal(double areaTotal) {
        this.areaTotal = areaTotal;
    }

    public String getEndereco() {
        return endereco;
    }

    public void setEndereco(String endereco) {
        this.endereco = endereco;
    }

    public double getValorBaseAluguel() {
        return valorBaseAluguel;
    }

    public void setValorBaseAluguel(double valorBaseAluguel) {
        this.valorBaseAluguel = valorBaseAluguel;
    }
}
