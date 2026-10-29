package org.example.model;

import java.time.Year;
import java.util.Locale;

public abstract class Veiculo {

    private String marca;
    private String modelo;
    private int anoFabricacao;
    private double precoBase;

    public abstract double calcularImposto();

    public int idadeVeiculo(){
        return Year.now().getValue() - this.getAnoFabricacao();
    }

    @Override
    public String toString() {
        return "Marca: " + this.getMarca() + " | Modelo: " + this.getModelo() + " | Ano de Fabricação: " + this.getAnoFabricacao() + " | Preço Base: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getPrecoBase());
    }

    public Veiculo(int anoFabricacao, String marca, String modelo, double precoBase) {
        this.anoFabricacao = anoFabricacao;
        this.marca = marca;
        this.modelo = modelo;
        this.precoBase = precoBase;
    }

    public int getAnoFabricacao() {
        return anoFabricacao;
    }

    public void setAnoFabricacao(int anoFabricacao) {
        this.anoFabricacao = anoFabricacao;
    }

    public String getMarca() {
        return marca;
    }

    public void setMarca(String marca) {
        this.marca = marca;
    }

    public String getModelo() {
        return modelo;
    }

    public void setModelo(String modelo) {
        this.modelo = modelo;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public void setPrecoBase(double precoBase) {
        this.precoBase = precoBase;
    }
}
