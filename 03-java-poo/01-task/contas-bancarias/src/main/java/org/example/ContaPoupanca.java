package org.example;

public class ContaPoupanca extends ContaBancaria{


    public ContaPoupanca(int numeroConta, String titular) {
        super(numeroConta, titular);
    }

    public void renderRendimento(double taxa){
        double valorRendimento = this.getSaldo() * (taxa/1000);
        this.depositar(valorRendimento);
    }
}
