package org.example;

import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        Scanner entrada = new Scanner(System.in);

        System.out.println("Criando conta: 1 - Conta-Corrente | 2 - Conta Poupança");
        System.out.println("Escolha o tipo de conta: ");
        int tipoConta = Integer.parseInt(entrada.nextLine());

        System.out.println("Escolha o numero da conta: ");
        int numConta = Integer.parseInt(entrada.nextLine());

        System.out.println("Digite o nome do Titular da conta: ");
        String titularConta = entrada.nextLine();

        ContaBancaria conta = null;

        while(conta == null) {
            conta = switch (tipoConta){
                case 1 -> {
                    System.out.println("Digite o valor do cheque especial da conta: ");
                    double chequeEspecial = Double.parseDouble(entrada.nextLine());
                    yield conta = new ContaCorrente(numConta, titularConta, chequeEspecial);
                }
                case 2 -> conta = new ContaPoupanca(numConta, titularConta);
                default -> {
                    System.out.println("Tipo de conta invalido!");
                    yield null;
                }
            };
        }


        int interacaoConta = 1;
        double valorDeposito;
        double valorSaque;

        while(interacaoConta != 0){
            System.out.println("Digite o que deseja fazer:");
            System.out.println(" 1 - Depositar");
            System.out.println(" 2 - Sacar");
            if (conta.getClass() == ContaPoupanca.class){
                System.out.println(" 3 - Render");
            }

            interacaoConta = Integer.parseInt(entrada.nextLine());

            switch (interacaoConta){
                case 1 -> {
                    System.out.println("Digite o valor que deseja depositar: ");
                    valorDeposito = Double.parseDouble(entrada.nextLine());
                    conta.depositar(valorDeposito);
                }case 2 -> {
                    System.out.println("Digite o valor que deseja sacar: ");
                    valorSaque = Double.parseDouble(entrada.nextLine());
                    double valorSacado = conta.sacar(valorSaque);
                    System.out.println("Valor Sacado: " + valorSacado);

                }case 3 -> {
                    System.out.println(" 3 - Rendendo");
                    ContaPoupanca contaPoupanca = (ContaPoupanca) conta;
                    contaPoupanca.renderRendimento(15);

                } case 0 -> System.out.println("Saindo do Sistema!");
                default -> System.out.println("Entrada invalida!");

            }

            System.out.println("Saldo atual da conta: " + conta.getSaldo());
        }

        System.out.println("Sistema fechado!");

        entrada.close();

    }
}
