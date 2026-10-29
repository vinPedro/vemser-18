package org.example.model;

import java.util.Locale;

public class Apartamento extends Imovel{

    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(double areaTotal, String endereco, double valorBaseAluguel, int numeroAndar, double valorCondominio) {
        super(areaTotal, endereco, valorBaseAluguel);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    @Override
    public double calcularValorTotalLocacao() {
        return this.getValorBaseAluguel() + this.getValorCondominio();
    }

    @Override
    public String toString() {
        return super.toString() + " | Numero do Apartamento: " + this.getNumeroAndar() + " | Valor do Condominio: R$ " +
                String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getValorCondominio())+
                        " | Valor Total da Locação: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularValorTotalLocacao());
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }

    public void setNumeroAndar(int numeroAndar) {
        this.numeroAndar = numeroAndar;
    }

    public double getValorCondominio() {
        return valorCondominio;
    }

    public void setValorCondominio(double valorCondominio) {
        this.valorCondominio = valorCondominio;
    }
}
