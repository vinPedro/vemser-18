package org.example;

public class ContaCorrente extends ContaBancaria{

    private double chequeEspecial;

    public ContaCorrente(int numeroConta, String titular, double chequeEspecial) {
        super(numeroConta, titular);
        this.chequeEspecial = chequeEspecial;
    }

    @Override
    public double sacar(double valor) {
        if(this.getSaldo() < valor){
            double saqueCheque = valor - this.getSaldo();
            if (this.getChequeEspecial() >= saqueCheque){
                super.sacar(this.getSaldo());
                System.out.println("Sacando do cheque especial");
                this.setChequeEspecial(this.chequeEspecial - saqueCheque);
                return valor;
            }else {
                System.out.println("Saldo do cheque especial insuficiente!");
                return 0;
            }
        }else {
            return super.sacar(valor);
        }
    }

    public double getChequeEspecial() {
        return chequeEspecial;
    }

    private void setChequeEspecial(double chequeEspecial) {
        this.chequeEspecial = chequeEspecial;
    }
}
