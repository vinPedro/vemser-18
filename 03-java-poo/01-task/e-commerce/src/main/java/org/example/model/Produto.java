package org.example.model;

import java.util.Locale;

public abstract class Produto {

    private String nome;
    private double precoBase;

    public Produto(String nome, double precoBase) {
        this.nome = nome;
        this.precoBase = precoBase;
    }

    public String getNome() {
        return nome;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public String detalhesProduto(){
        return "Nome do Produto : " + this.getNome() + " | Preço Base: R$ " + String.format(Locale.forLanguageTag("pt-BR"), "%.2f", this.getPrecoBase())  + " | ";
    }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public void setPrecoBase(double precoBase) {
        this.precoBase = precoBase;
    }

    public abstract  double calcularPrecoFinal();
}
