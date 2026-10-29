package org.example.model;

import java.util.Locale;

public class Casa extends Imovel{

    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(double areaTotal, String endereco, double valorBaseAluguel, boolean possuiPiscina, double tamanhoQuintal) {
        super(areaTotal, endereco, valorBaseAluguel);
        this.possuiPiscina = possuiPiscina;
        this.tamanhoQuintal = tamanhoQuintal;
    }

    @Override
    public double calcularValorTotalLocacao() {
        double taxaPiscina = this.isPossuiPiscina() ? 200 : 0;
        return this.getValorBaseAluguel() + taxaPiscina;
    }

    @Override
    public String toString() {
        return super.toString() + " | Tamanho do Quintal da Casa: " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getTamanhoQuintal()) +
                " | Possui piscina: " + this.isPossuiPiscina() +
                " | Valor Total da Locação: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularValorTotalLocacao());
    }

    public boolean isPossuiPiscina() {
        return possuiPiscina;
    }

    public void setPossuiPiscina(boolean possuiPiscina) {
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

    public void setTamanhoQuintal(double tamanhoQuintal) {
        this.tamanhoQuintal = tamanhoQuintal;
    }


}
