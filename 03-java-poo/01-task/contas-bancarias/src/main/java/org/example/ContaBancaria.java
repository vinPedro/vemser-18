package org.example;

public abstract class ContaBancaria {

    private String titular;
    private int numeroConta;
    private double saldo = 50;

    public ContaBancaria(int numeroConta, String titular) {
        this.numeroConta = numeroConta;
        this.titular = titular;
    }

    public void depositar(double valor){
        if (valor > 0){
            this.setSaldo(this.getSaldo() + valor);
        }else {
            System.out.println("Valor Invalido!");
        }

    }

    public double sacar(double valor){
        if(valor > 0){
            if(valor > this.getSaldo()){
                System.out.println("Saldo insuficiente!");
                return 0;
            }else {
                setSaldo(this.getSaldo() - valor);
                return valor;
            }
        }else {
            System.out.println("Entrada invalida!");
            return 0;
        }

    }

    public int getNumeroConta() {
        return numeroConta;
    }

    public double getSaldo() {
        return saldo;
    }

    public String getTitular() {
        return titular;
    }

    public void setNumeroConta(int numeroConta) {
        this.numeroConta = numeroConta;
    }

    private void setSaldo(double saldo) {
        this.saldo = saldo;
    }

    public void setTitular(String titular) {
        this.titular = titular;
    }
}
