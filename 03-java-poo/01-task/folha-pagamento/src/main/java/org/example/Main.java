package org.example;

import org.example.model.Caminhao;
import org.example.model.Carro;
import org.example.model.Veiculo;

import java.util.Scanner;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    static void main() {
        Scanner entrada = new Scanner(System.in);
        Veiculo[] frota = new Veiculo[2];

        System.out.println("Digite o nome da Frota: ");
        String nomeFrota = entrada.nextLine();

        Veiculo veiculo;

        for(int i = 0; i < 2; i++){

            System.out.println("Digite a marca do veiculo: ");
            String marca= entrada.nextLine();

            System.out.println("Digite o modelo do veiculo: ");
            String modelo = entrada.nextLine();

            System.out.println("Digite o ano do veiculo: ");
            int ano = Integer.parseInt(entrada.nextLine());

            System.out.println("Digite o preço do veiculo: ");
            double preco = Double.parseDouble(entrada.nextLine());

            System.out.println("Digite o tipo do veiculo: 1 - Carro | 2 - Caminhão");
            int tipo = Integer.parseInt(entrada.nextLine());

            if(tipo == 1){
                System.out.println("Digite a quantidade de portas do veiculo: ");
                int portas = Integer.parseInt(entrada.nextLine());

                System.out.println("Digite se o veiculo tem ar-condicionado do veiculo: 1 -> Sim | 2 - Não");
                boolean arCondicionado = Integer.parseInt(entrada.nextLine()) == 1;

                veiculo = new Carro(ano, marca, modelo, preco, portas, arCondicionado);
            }else {
                System.out.println("Digite a capacidade em toneladas do veiculo: ");
                double capacidadeToneladas = Double.parseDouble(entrada.nextLine());

                System.out.println("Digite a quantidade de eixos do veiculo: ");
                int quantidadeEixos = Integer.parseInt(entrada.nextLine());

                veiculo = new Caminhao(ano, marca, modelo, preco, capacidadeToneladas, quantidadeEixos);
            }

            frota[i] = veiculo;
        }

        System.out.println("Nome da Frota: " + nomeFrota);
        for(Veiculo transporte : frota){
            System.out.println(transporte.toString());
            System.out.println(" Imposto: " + transporte.calcularImposto());
        }
    }
}
