package org.example.model;

import java.util.Locale;

public class Carro extends Veiculo{

    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(int anoFabricacao, String marca, String modelo, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(anoFabricacao, marca, modelo, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public double calcularImposto() {
        double taxaArCondicionado = this.temArCondicionado ? 700.00 : 0;
        return (( (this.getPrecoBase() * 0.10) + (500 * this.getQuantidadePortas()) + taxaArCondicionado) - (this.idadeVeiculo() * 100));
    }

    @Override
    public String toString() {
        return super.toString() + " | Quantidade de Portas: " + this.getQuantidadePortas() + " | Possui Ar-Condicionado: " + this.isTemArCondicionado() + " | Valor do Imposto: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.calcularImposto());
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }

    public void setQuantidadePortas(int quantidadePortas) {
        this.quantidadePortas = quantidadePortas;
    }

    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }

    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }
}
