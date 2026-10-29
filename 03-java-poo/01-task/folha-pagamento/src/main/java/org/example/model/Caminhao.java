package org.example.model;

import java.util.Locale;

public class Caminhao extends Veiculo{

    private double capacidadeCargaToneladas;
    private int quantidadeEixos;

    public Caminhao(int anoFabricacao, String marca, String modelo, double precoBase, double capacidadeCargaToneladas, int quantidadeEixos) {
        super(anoFabricacao, marca, modelo, precoBase);
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
        this.quantidadeEixos = quantidadeEixos;
    }

    @Override
    public double calcularImposto() {
        return (( (this.getPrecoBase() * 0.10) + (1200 * this.getQuantidadeEixos()) + (this.getCapacidadeCargaToneladas() * 200)) - (this.idadeVeiculo() * 100));
    }

    @Override
    public String toString() {
        return super.toString() + " | Capacidade de Carga em Toneladas: " + this.getCapacidadeCargaToneladas() + " | Quantidade de Eixos: " +
                this.getQuantidadeEixos() + " | Valor do Imposto: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularImposto());
    }

    public double getCapacidadeCargaToneladas() {
        return capacidadeCargaToneladas;
    }

    public void setCapacidadeCargaToneladas(double capacidadeCargaToneladas) {
        this.capacidadeCargaToneladas = capacidadeCargaToneladas;
    }

    public int getQuantidadeEixos() {
        return quantidadeEixos;
    }

    public void setQuantidadeEixos(int quantidadeEixos) {
        this.quantidadeEixos = quantidadeEixos;
    }
}
